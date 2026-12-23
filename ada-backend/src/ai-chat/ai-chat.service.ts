import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma/prisma.service';
import { buildAiChatPrompt, ProjectContext } from './ai-chat-prompt.builder';
import { AiMessage, AiProvider } from '../ai/ai-provider';
import { MessageResponseDto } from '../outputs/ai-chat/message-response.dto';
import { AiUnavailableException } from '../common/exceptions/ai/ai-unavailable.exception';
import { AppException } from '../common/exceptions/app.exception';
import { ErrorCode } from '../common/enums/error-code.enum';
import { buildSummaryPrompt } from './ai-summery-prompt.builder';
import { AiSummaryException } from '../common/exceptions/ai/ai-summery-exception.exception';

const MESSAGE_FIELDS = {
  id: true,
  role: true,
  content: true,
  createdAt: true,
} as const;

@Injectable()
export class AiChatService {
  private readonly logger = new Logger(AiChatService.name);

  constructor(
    private readonly prismaService: PrismaService,
    private readonly aiProvider: AiProvider,
  ) {}

  async preparePromptOfProject(
    project: ProjectContext & { id: string },
    question: string,
  ): Promise<AiMessage[]> {
    // Get the messages ordered by newest.
    // TODO get the messages from one service like messages service.
    const messages = await this.prismaService.message.findMany({
      where: { projectId: project.id },
      orderBy: { createdAt: 'desc' },
      take: 20, // limit the last 20 messages, we can have that configured in the future.
      select: { role: true, content: true },
    });

    return buildAiChatPrompt(project, messages.reverse(), question);
  }

  async findMessages(projectId: string): Promise<MessageResponseDto[]> {
    return this.prismaService.message.findMany({
      where: { projectId },
      orderBy: { createdAt: 'asc' },
      select: MESSAGE_FIELDS,
    });
  }

  /**
   * Asks the AI a question and returns its answer as a stream of server-sent events.
   *
   * @throws AiUnavailableException if the AI fails before its answer starts
   */
  async askAi(
    project: ProjectContext & { id: string },
    question: string,
  ): Promise<AsyncIterable<string>> {
    const askedAt = new Date();

    const prompt = await this.preparePromptOfProject(project, question);
    const pieces = this.aiProvider.streamAnswer(prompt)[Symbol.asyncIterator]();

    const firstPiece = await pieces.next();
    if (firstPiece.done) {
      throw new AiUnavailableException();
    }

    return this.streamEvents(pieces, firstPiece, (answer) =>
      this.saveMessages(project.id, question, askedAt, answer),
    );
  }

  private async *streamEvents(
    pieces: AsyncIterator<string>,
    firstPiece: IteratorResult<string>,
    save: (answer: string) => object | Promise<object>,
  ): AsyncGenerator<string> {
    let answer = '';
    try {
      for (let piece = firstPiece; !piece.done; piece = await pieces.next()) {
        answer += piece.value;
        yield toEvent('text', { text: piece.value });
      }
      yield toEvent('done', await save(answer));
    } catch (error) {
      // The stream has already started, so the error must be sent as an event.
      yield toEvent('error', this.toErrorBody(error));
    } finally {
      // Stops the AI if the user closes the page before the answer is complete.
      await pieces.return?.();
    }
  }

  private async saveMessages(
    projectId: string,
    question: string,
    askedAt: Date,
    answer: string,
  ): Promise<MessageResponseDto> {
    const [, saved] = await this.prismaService.$transaction([
      this.prismaService.message.create({
        data: {
          projectId,
          role: 'user',
          content: question,
          createdAt: askedAt,
        },
      }),
      this.prismaService.message.create({
        data: { projectId, role: 'assistant', content: answer },
        select: MESSAGE_FIELDS,
      }),
    ]);

    return saved;
  }

  private toErrorBody(error: unknown): string | object {
    if (error instanceof AppException) {
      return error.getResponse();
    }

    this.logger.error('Could not finish the answer', error);

    return { message: 'Something went wrong', code: ErrorCode.InternalError };
  }

  async resetChat(projectId: string): Promise<void> {
    await this.prismaService.message.updateMany({
      where: { projectId, deletedAt: null },
      data: { deletedAt: new Date() },
    });
  }

  async summarise(
    project: ProjectContext & { id: string },
  ): Promise<AsyncIterable<string> | null> {
    const messages = await this.findLastMessages(project.id, 100);
    if (messages.length === 0) {
      return null;
    }

    return this.startAnswer(
      buildSummaryPrompt(project, messages),
      (content) => ({ content }),
    );
  }

  private async findLastMessages(
    projectId: string,
    limit: number,
  ): Promise<AiMessage[]> {
    const messages = await this.prismaService.message.findMany({
      where: { projectId, deletedAt: null },
      orderBy: { createdAt: 'desc' },
      take: limit,
      select: { role: true, content: true },
    });

    return messages.reverse();
  }

  private async startAnswer(
    prompt: AiMessage[],
    finish: (answer: string) => object | Promise<object>,
  ): Promise<AsyncIterable<string>> {
    const pieces = this.aiProvider.streamAnswer(prompt)[Symbol.asyncIterator]();

    const firstPiece = await pieces.next();
    if (firstPiece.done) {
      throw new AiSummaryException();
    }

    return this.streamEvents(pieces, firstPiece, finish);
  }
}

function toEvent(name: 'text' | 'done' | 'error', data: unknown): string {
  return `event: ${name}\ndata: ${JSON.stringify(data)}\n\n`;
}

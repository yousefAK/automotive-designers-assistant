import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AiMessage, AiProvider } from '../ai-provider';
import { OpenAI } from 'openai';
import { AiUnavailableException } from '../../common/exceptions/ai/ai-unavailable.exception';

const MODEL = 'openrouter/free';

@Injectable()
export class OpenRouterProvider extends AiProvider {
  private readonly logger = new Logger(OpenRouterProvider.name);
  private readonly client: OpenAI;

  constructor(config: ConfigService) {
    super();
    const apiKey = config.get<string>('OPENROUTER_API_KEY', '');
    if (!apiKey) {
      this.logger.warn('OPENROUTER_API_KEY is empty, so the AI cannot answer');
    }

    this.client = new OpenAI({
      // The client refuses an empty key.
      apiKey: apiKey || 'missing',
      baseURL: 'https://openrouter.ai/api/v1',
    });
  }

  /** Sends the messages to OpenRouter and gives the answer back piece by piece. */
  async *streamAnswer(messages: AiMessage[]): AsyncIterable<string> {
    try {
      const stream = await this.client.chat.completions.create({
        model: MODEL,
        messages,
        stream: true,
      });
      for await (const chunk of stream) {
        const text = chunk.choices[0]?.delta?.content;
        if (text) {
          yield text;
        }
      }
    } catch (error) {
      this.logger.error('OpenRouter request failed', error);
      throw new AiUnavailableException();
    }
  }
}

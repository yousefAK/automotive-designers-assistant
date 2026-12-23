import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Post,
  StreamableFile,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { Readable } from 'node:stream';
import { ErrorResponseDto } from '../outputs/error-response.dto';
import { SwaggerDataResponse } from '../common/decorators/swagger-data-response.decorator';
import { CurrentUserId } from '../common/decorators/current-user-id.decorator';
import { ProjectResponseDto } from '../outputs/projects/project-response.dto';
import { ProjectNotFoundException } from '../common/exceptions/projects/project-not-found.exception';
import { MessageResponseDto } from '../outputs/ai-chat/message-response.dto';
import { AiChatService } from './ai-chat.service';
import { ProjectsService } from '../projects/projects.service';
import { MessageInputDto } from '../inputs/ai-chat/message-input.dto';

@ApiTags('AI Chat')
@ApiBearerAuth()
@ApiUnauthorizedResponse({
  type: ErrorResponseDto,
  description: 'Missing, fake or expired token',
})
@ApiNotFoundResponse({
  type: ErrorResponseDto,
  description: 'The project not found',
})
@Controller('projects/:projectId/messages')
export class AiChatController {
  constructor(
    private readonly aiChatService: AiChatService,
    private readonly projectsService: ProjectsService,
  ) {}

  /** Sends a question to the AI and streams the answer piece by piece. */
  @Post()
  @ApiOperation({
    summary: 'Ask the AI a question and stream the answer',
  })
  @ApiOkResponse({
    description: 'The answer as server-sent events',
    content: {
      'text/event-stream': {
        schema: {
          type: 'string',
        },
      },
    },
  })
  @ApiBadRequestResponse({
    type: ErrorResponseDto,
    description: 'Invalid input',
  })
  async askAi(
    @CurrentUserId() userId: string,
    @Param('projectId', ParseUUIDPipe) projectId: string,
    @Body() { content }: MessageInputDto,
  ): Promise<StreamableFile> {
    const project = await this.getProject(userId, projectId);
    const events = await this.aiChatService.askAi(project, content);

    return new StreamableFile(Readable.from(events), {
      type: 'text/event-stream',
    });
  }

  @Get()
  @ApiOperation({
    summary: 'Get the messages of the project',
  })
  @SwaggerDataResponse(MessageResponseDto, HttpStatus.OK, true)
  async findAll(
    @CurrentUserId() userId: string,
    @Param('projectId', ParseUUIDPipe) projectId: string,
  ): Promise<{ data: MessageResponseDto[] }> {
    const project = await this.getProject(userId, projectId);

    return { data: await this.aiChatService.findMessages(project.id) };
  }

  private async getProject(
    userId: string,
    projectId: string,
  ): Promise<ProjectResponseDto> {
    const project = await this.projectsService.findOne(userId, projectId);
    if (!project) {
      throw new ProjectNotFoundException();
    }

    return project;
  }

  @Delete()
  @ApiOperation({ summary: 'Reset the chat of a project' })
  async reset(
    @CurrentUserId() userId: string,
    @Param('projectId', ParseUUIDPipe) projectId: string,
  ): Promise<void> {
    const project = await this.getProject(userId, projectId);

    await this.aiChatService.resetChat(project.id);
  }
}

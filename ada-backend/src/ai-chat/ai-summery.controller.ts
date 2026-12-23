import {
  Body,
  Controller,
  Param,
  ParseUUIDPipe,
  Post,
  StreamableFile,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiNotFoundResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { ErrorResponseDto } from '../outputs/error-response.dto';
import { CurrentUserId } from '../common/decorators/current-user-id.decorator';
import { AiChatService } from './ai-chat.service';
import { ProjectsService } from '../projects/projects.service';
import { AiSummaryException } from '../common/exceptions/ai/ai-summery-exception.exception';
import { Readable } from 'node:stream';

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
@Controller('projects/:projectId/summary')
export class AiSummeryController {
  constructor(
    private readonly aiChatService: AiChatService,
    private readonly projectsService: ProjectsService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Summarise the key design decisions' })
  async summarise(
    @CurrentUserId() userId: string,
    @Param('projectId', ParseUUIDPipe) projectId: string,
  ): Promise<StreamableFile> {
    const project = await this.projectsService.getProject(userId, projectId);

    const events = await this.aiChatService.summarise(project);
    if (!events) {
      throw new AiSummaryException();
    }

    return new StreamableFile(Readable.from(events), {
      type: 'text/event-stream',
    });
  }
}

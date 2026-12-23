import { Body, Controller, HttpStatus, Post } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { ErrorResponseDto } from '../outputs/error-response.dto';
import { ProjectsService } from './projects.service';
import { SwaggerDataResponse } from '../common/decorators/swagger-data-response.decorator';
import { ProjectResponseDto } from '../outputs/projects/project-response.dto';
import { CurrentUserId } from '../common/decorators/current-user-id.decorator';
import { CreateProjectDto } from '../inputs/projects/create-project.dto';

@ApiTags('projects')
@ApiBearerAuth()
@ApiUnauthorizedResponse({
  type: ErrorResponseDto,
  description: 'Missing, fake or expired token',
})
@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Post()
  @ApiOperation({
    summary: 'Create a project',
  })
  @SwaggerDataResponse(ProjectResponseDto, HttpStatus.CREATED)
  @ApiBadRequestResponse({
    type: ErrorResponseDto,
    description: 'Invalid input',
  })
  async create(
    @CurrentUserId() userId: string,
    @Body() dto: CreateProjectDto,
  ): Promise<{ data: ProjectResponseDto }> {
    return { data: await this.projectsService.create(userId, dto) };
  }
}

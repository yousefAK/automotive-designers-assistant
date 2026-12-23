import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Post,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiNotFoundResponse,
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
import { ProjectNotFoundException } from '../common/exceptions/projects/project-not-found.exception';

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

  @Get()
  @ApiOperation({ summary: 'List authenticated user projects' })
  @SwaggerDataResponse(ProjectResponseDto, HttpStatus.OK, true)
  async findAll(
    @CurrentUserId() userId: string,
  ): Promise<{ data: ProjectResponseDto[] }> {
    return { data: await this.projectsService.findAll(userId) };
  }

  @Get(':id')
  @ApiOperation({ summary: 'get project' })
  @SwaggerDataResponse(ProjectResponseDto)
  @ApiNotFoundResponse({
    type: ErrorResponseDto,
    description: 'The project not found',
  })
  async findOne(
    @CurrentUserId() userId: string,
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<{ data: ProjectResponseDto }> {
    const project = await this.projectsService.findOne(userId, id);

    if (!project) {
      throw new ProjectNotFoundException();
    }

    return { data: project };
  }
}

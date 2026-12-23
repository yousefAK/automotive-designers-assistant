import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma/prisma.service';
import { CreateProjectDto } from '../inputs/projects/create-project.dto';
import { ProjectResponseDto } from '../outputs/projects/project-response.dto';
import { ProjectNotFoundException } from '../common/exceptions/projects/project-not-found.exception';

// Fields we send to the prisma client
const PROJECT_FIELDS = {
  id: true,
  title: true,
  description: true,
  createdAt: true,
  updatedAt: true,
} as const;

@Injectable()
export class ProjectsService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(
    ownerId: string,
    { title, description }: CreateProjectDto,
  ): Promise<ProjectResponseDto> {
    return this.prismaService.project.create({
      data: { title, description, ownerId },
      select: PROJECT_FIELDS,
    });
  }

  async findAll(ownerId: string): Promise<ProjectResponseDto[]> {
    return this.prismaService.project.findMany({
      where: { ownerId },
      orderBy: { createdAt: 'desc' },
      select: PROJECT_FIELDS,
    });
  }

  async findOne(
    ownerId: string,
    id: string,
  ): Promise<ProjectResponseDto | null> {
    return await this.prismaService.project.findFirst({
      where: { id, ownerId },
      select: PROJECT_FIELDS,
    });
  }

  async getProject(
    userId: string,
    projectId: string,
  ): Promise<ProjectResponseDto> {
    const project = await this.findOne(userId, projectId);
    if (!project) {
      throw new ProjectNotFoundException();
    }

    return project;
  }
}

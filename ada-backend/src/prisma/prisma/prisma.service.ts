import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  private readonly logger = new Logger(PrismaService.name);

  constructor(config: ConfigService) {
    super({
      datasourceUrl: config.getOrThrow<string>('POSTGRES_DATABASE_URL'),
    });
  }

  /** Opens the database connection when the backend starts. */
  async onModuleInit(): Promise<void> {
    await this.$connect();
    this.logger.log('Connected to the database');
  }

  /** Closes the database connection when the backend stops. */
  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
  }
}

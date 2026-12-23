import { Module } from '@nestjs/common';
import { HealthController } from './health/health/health.controller';
import { PrismaModule } from './prisma/prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';
import { AuthenticationModule } from './authentication/authentication.module';
import { UsersModule } from './users/users.module';
import { APP_FILTER } from '@nestjs/core';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';
import { ProjectsModule } from './projects/projects.module';
import { AiChatModule } from './ai-chat/ai-chat.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      // Just for local development testing, in production we will use the environment variables from the container
      envFilePath: '../.env',
    }),
    PrismaModule,
    AuthenticationModule,
    UsersModule,
    ProjectsModule,
    AiChatModule,
  ],
  controllers: [HealthController],
  providers: [{ provide: APP_FILTER, useClass: AllExceptionsFilter }],
})
export class AppModule {}

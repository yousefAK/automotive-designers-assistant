import { Module } from '@nestjs/common';
import { AiChatService } from './ai-chat.service';
import { AiModule } from '../ai/ai.module';
import { AiChatController } from './ai-chat.controller';
import { ProjectsModule } from '../projects/projects.module';

@Module({
  imports: [AiModule, ProjectsModule],
  providers: [AiChatService],
  controllers: [AiChatController],
})
export class AiChatModule {}

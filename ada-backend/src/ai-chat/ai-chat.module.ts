import { Module } from '@nestjs/common';
import { AiChatService } from './ai-chat.service';
import { AiModule } from '../ai/ai.module';
import { ProjectsModule } from '../projects/projects.module';
import { AiSummeryController } from './ai-summery.controller';
import { AiChatController } from './ai-chat.controller';

@Module({
  imports: [AiModule, ProjectsModule],
  providers: [AiChatService],
  controllers: [AiChatController, AiSummeryController],
})
export class AiChatModule {}

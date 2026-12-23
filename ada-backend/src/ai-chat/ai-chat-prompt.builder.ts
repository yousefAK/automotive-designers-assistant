import { AiMessage } from '../ai/ai-provider';
import { AI_CHAT_PROJECT_INSTRUCTIONS } from '../ai/instructions/ai-chat-project.instructions';

export interface ProjectContext {
  title: string;
  description: string | null;
}

export function buildAiChatPrompt(
  project: ProjectContext,
  recentMessages: AiMessage[],
  question: string,
): AiMessage[] {
  const instructions = [
    AI_CHAT_PROJECT_INSTRUCTIONS.chat,
    '',
    `Project title: ${project.title}`,
    `Design context: ${project.description || 'No description provided.'}`,
  ].join('\n');

  return [
    { role: 'system', content: instructions },
    ...recentMessages,
    { role: 'user', content: question },
  ];
}

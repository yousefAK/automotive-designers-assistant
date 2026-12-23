import { AiMessage } from '../ai/ai-provider';
import { AI_SUMMARY_INSTRUCTIONS } from '../ai/instructions/ai-chat-project.instructions';

export interface ProjectContext {
  title: string;
  description: string | null;
}

export function buildSummaryPrompt(
  project: ProjectContext,
  messages: AiMessage[],
): AiMessage[] {
  const content = [
    AI_SUMMARY_INSTRUCTIONS.summary,
    '',
    `Project title: ${project.title}`,
    `Design context: ${project.description || 'Not described yet'}`,
  ].join('\n');

  return [
    { role: 'system', content },
    ...messages,
    {
      role: 'user',
      content: AI_SUMMARY_INSTRUCTIONS.question,
    },
  ];
}

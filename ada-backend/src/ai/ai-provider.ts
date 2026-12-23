export interface AiMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export abstract class AiProvider {
  /**
   * Sends the messages to the AI and return the answer back piece by piece.
   *
   * @throws AiUnavailableException
   */
  abstract streamAnswer(messages: AiMessage[]): AsyncIterable<string>;
}

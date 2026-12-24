import {apiRequest} from "@/backend-api/api-connect.ts";

export const MessageRole = {
    User: 'user',
    Assistant: 'assistant',
} as const
type KnownMessageRole = (typeof MessageRole)[keyof typeof MessageRole]
export type MessageRoleValue = KnownMessageRole | (string & {})

export interface Message {
    id: string
    role: MessageRoleValue
    content: string
}

export function getMessages(projectId: string) {
    return apiRequest<Message>(`/projects/${projectId}/messages`, { method: 'GET' })
}
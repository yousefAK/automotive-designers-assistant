import {apiRequest} from "@/backend-api/api-connect.ts";

export interface Message {
    id: string
    content: string
}

export function getMessages(projectId: string) {
    return apiRequest<Message>(`/projects/${projectId}/messages`, { method: 'GET' })
}
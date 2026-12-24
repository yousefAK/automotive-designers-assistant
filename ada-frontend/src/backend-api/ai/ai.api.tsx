import {apiStream} from "@/backend-api/api-connect.ts";

export function askAi(
    projectId: string,
    question: string,
    onText: (text: string) => void,
) {
    return apiStream(`/projects/${projectId}/messages`, onText, {
        content: question,
    })
}
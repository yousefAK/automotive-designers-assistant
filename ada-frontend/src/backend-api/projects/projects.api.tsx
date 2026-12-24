import {apiRequest} from "@/backend-api/api-connect.ts";

export interface Project {
    id: string
    title: string
    description: string | null
}

export function getProjects() {
    return apiRequest<Project[]>('/projects', {
        method: 'GET',
    })
}
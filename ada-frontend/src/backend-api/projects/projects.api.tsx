import {apiRequest} from "@/backend-api/api-connect.ts";

export interface Project {
    id: string
    title: string
    description: string | null
}

export interface NewProject {
    title: string
    description: string | null
}

export function getProjects() {
    return apiRequest<Project[]>('/projects', { method: 'GET' })
}

export function createProject(project: NewProject) {
    return apiRequest<Project>('/projects', { method: 'POST', body: project })
}

export function getProject(projectId: string) {
    return apiRequest<Project>(`/projects/${projectId}`, { method: 'GET' })
}
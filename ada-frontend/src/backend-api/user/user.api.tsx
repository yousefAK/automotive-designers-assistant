import {apiRequest} from "@/backend-api/api-connect.ts";

export interface CurrentUser {
    name: string
    email: string
}

export function getCurrentUser() {
    return apiRequest<{ accessToken: string }>('/user', {
        method: 'GET',
    })
}
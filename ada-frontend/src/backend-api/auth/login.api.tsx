import {apiRequest} from "@/backend-api/api-connect.ts";

export interface Credentials {
    email: string
    password: string
}

export function login(credentials: Credentials) {
    return apiRequest<{ accessToken: string }>('/login', {
        method: 'POST',
        body: credentials,
    })
}
import {useAuthStore} from "@/stores/auth.store.ts";

export async function apiRequest<T>(
    path: string,
    { method = 'GET', body }: { method?: string; body?: unknown } = {},
): Promise<T> {
    const { token } = useAuthStore.getState()

    const response = await fetch(`/api/v1${path}`, {
        method,
        headers: {
            ...(body !== undefined && { 'Content-Type': 'application/json' }),
            ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: body === undefined ? undefined : JSON.stringify(body),
    }).catch(() => {
        console.log('error occured, the server cannot be reached');
    })

    const result = await response.json().catch(() => null)

    if (!response.ok) {
        console.log('something went wrong');
    }

    // always we return what we have inside the data.
    return result?.data
}
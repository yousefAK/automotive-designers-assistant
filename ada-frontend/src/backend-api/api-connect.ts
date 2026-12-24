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

export async function apiStream(
    path: string,
    onText: (text: string) => void,
    body?: unknown,
): Promise<void> {
    const { token } = useAuthStore.getState()

    const response = await fetch(`/api/v1${path}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify(body),
    })

    if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`)
    }

    if (!response.body) {
        throw new Error('The response has no body')
    }

    const reader = response.body!.pipeThrough(new TextDecoderStream()).getReader()
    let received = ''

    while (true) {
        const { done, value } = await reader.read().catch(() => {
            console.log('error occurred')
        })
        if (done) {
            console.log('done')
        }
        received += value

        const events = received.split('\n\n')
        received = events.pop()!
        for (const event of events) {
            const [nameLine, dataLine] = event.split('\n')
            const data = JSON.parse(dataLine.slice('data: '.length))

            if (nameLine === 'event: text') onText(data.text)
            if (nameLine === 'event: done') return
            if (nameLine === 'event: error') {
                console.log('error occurred');
            }
        }
    }
}
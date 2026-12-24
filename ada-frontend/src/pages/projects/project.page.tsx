import {Link, useParams} from "@tanstack/react-router";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {getProject} from "@/backend-api/projects/projects.api.tsx";
import {Button} from "@/components/ui/button.tsx";
import {getMessages, MessageRole} from "@/backend-api/messages/messages.api.tsx";
import {cn} from "cn";
import {Textarea} from "@/components/ui/textarea.tsx";
import type {FormEvent} from "react";
import {askAi} from "@/backend-api/ai/ai.api.tsx";

export function ProjectPage() {
    const { projectId } = useParams({ strict: false })

    const { data: project , isPending, isError } = useQuery({
        queryKey: ['project', projectId],
        queryFn: () => getProject(projectId),
    })

    const queryClient = useQueryClient()

    const askMutation = useMutation({
        mutationFn: (question: string) =>
            askAi(projectId, question, (text) =>
                // setAnswer((current) => current + text),
                console.log(text),
            ),
        // onMutate: () => setAnswer(''),
        // The backend has saved both messages now, so we load them from there.
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['messages', projectId] }),
    })

    // We need to handle those cases else we reach to undefined
    if (isPending) return <p>Loading project...</p>
    if (isError || !project) return <p>Could not load project.</p>

    const { isPendingAsking, error, variables: question } = askMutation

    function handleAskAi(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        const form = event.currentTarget
        const text = String(new FormData(form).get('question')).trim()
        if (text) {
            askMutation.mutate(text)
            form.reset()
        }
    }

    return (
        <main>
            <h1>{project.title}</h1>
            <p>{project.description}</p>
            <small>ID: {project.id}</small>

            <Button>
                <Link to="/projects">
                    Back to projects
                </Link>
            </Button>

            <MessageList projectId={projectId} />

            <form
                onSubmit={handleAskAi}
            >
                <Textarea
                    name="question"
                    maxLength={4000}
                    onKeyDown={sendWithEnter}
                />
                <Button type="submit">
                    Send
                </Button>
            </form>
        </main>
    )
}

function MessageList({ projectId }: { projectId: string }) {
    const {
        data: messages,
        // While the messages is not loaded yet or has an error, we should check that to avoid breaking the page.
        isPending,
        isError,
        error,
    } = useQuery({ queryKey: ['messages', projectId], queryFn: () => getMessages(projectId) })

    if (isPending) return <div>Loading projects...</div>
    if (isError) return <div>Could not load projects: {error.message}</div>
    if (!messages) return <div>No messages yet</div>
    if (messages.length === 0) return <div>No messages yet</div>

    return (
        <ul className="flex flex-col gap-3 pb-4">
            {messages.map((message) => (
                <li
                    key={message.id}
                    className={cn(
                        'rounded-lg px-4 py-2',
                        message.role === MessageRole.User &&
                        'ml-2 bg-blue-100 text-blue-900',
                        message.role === MessageRole.Assistant &&
                        'ml-4 bg-gray-100 text-gray-900',
                        message.role !== MessageRole.User &&
                        message.role !== MessageRole.Assistant &&
                        'ml-4 bg-yellow-100 text-yellow-900',
                    )}
                >
                    {message.content}
                </li>
            ))}
        </ul>
    )
}

function sendWithEnter(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Enter') {
        event.preventDefault()
        event.currentTarget.form?.requestSubmit()
    }
}

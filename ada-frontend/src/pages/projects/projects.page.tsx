import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {createProject, getProjects} from "@/backend-api/projects/projects.api.tsx";
import type {FormEvent} from "react";
import {Label} from "@/components/ui/label.tsx";
import {Input} from "@/components/ui/input.tsx";
import {Textarea} from "@/components/ui/textarea.tsx";
import {Button} from "@/components/ui/button.tsx";
import {Link} from "@tanstack/react-router";

export function ProjectsPage() {
    return (
        <main>
            <h1>Projects</h1>
            <CreateProjectForm />
            <ProjectsList />
        </main>
    )
}

function ProjectsList() {
    const {
        data: projects,
        // While the projects is not loaded yet or has an error, we should check that to avoid breaking the page.
        isPending,
        isError,
        error,
    } = useQuery({ queryKey: ['projects'], queryFn: getProjects })

    if (isPending) return <div>Loading projects...</div>
    if (isError) return <div>Could not load projects: {error.message}</div>
    if (!projects) return <div>No pages yet</div>
    if (projects.length === 0) return <div>No projects yet</div>

    console.log(projects)

    if (projects.length === 0) {
        return <div>No projects yet</div>
    }

    return (
        <ul>
            {projects.map((project) => (
                <li key={project.id}>
                    <Link
                        to="/projects/$projectId"
                        params={{ projectId: project.id }}
                        className="block rounded-lg border p-4 hover:bg-muted"
                    >
                        <h2>{project.title}</h2>
                        <p>
                            {project.description}
                        </p>
                    </Link>
                </li>
            ))}
        </ul>
    )
}

function CreateProjectForm() {
    const queryClient = useQueryClient()
    const createMutation = useMutation({
        mutationFn: createProject,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['projects'] }),
    })

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        const form = event.currentTarget
        const values = new FormData(form)
        createMutation.mutate(
            {
                title: String(values.get('title')),
                description: String(values.get('description')),
            },
            { onSuccess: () => form.reset() },
        )
    }

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <Label htmlFor="title">Title</Label>
                <Input id="title" name="title" maxLength={200} required />
            </div>

            <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                    id="description"
                    name="description"
                    maxLength={2000}
                />
            </div>

            {createMutation.isError && (
                <div>
                    {createMutation.error.message}
                </div>
            )}

            <Button type="submit">
                Create Project
            </Button>
        </form>
    )
}


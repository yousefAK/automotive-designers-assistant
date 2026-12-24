import {Link, useParams} from "@tanstack/react-router";
import {useQuery} from "@tanstack/react-query";
import {getProject} from "@/backend-api/projects/projects.api.tsx";
import {Button} from "@/components/ui/button.tsx";

export function ProjectPage() {
    const { projectId } = useParams({ strict: false })

    const { data: project , isPending, isError } = useQuery({
        queryKey: ['project', projectId],
        queryFn: () => getProject(projectId),
    })

    // We need to handle those cases else we reach to undefined
    if (isPending) return <p>Loading project...</p>
    if (isError || !project) return <p>Could not load project.</p>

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
        </main>
    )
}
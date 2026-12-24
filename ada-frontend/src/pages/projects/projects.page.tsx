import {useQuery} from "@tanstack/react-query";
import {getProjects} from "@/backend-api/projects/projects.api.tsx";

export function ProjectsPage() {
    return (
        <main>
            <h1>Projects</h1>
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
                    <h2>{project.title}</h2>
                    <p>
                        {project.description}
                    </p>
                </li>
            ))}
        </ul>
    )
}


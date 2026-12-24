import {createRootRoute, createRoute, createRouter} from "@tanstack/react-router";
import {LoginPage} from "@/pages/login/login.page.tsx";
import {ProjectsPage} from "@/pages/projects/projects.page.tsx";

const rootRoute = createRootRoute();

const homeRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
})

const loginRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/login',
    component: LoginPage,
})

const projectsRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/projects',
    component: ProjectsPage,
})

export const router = createRouter({
    routeTree: rootRoute.addChildren([
        homeRoute,
        loginRoute,
        projectsRoute,
    ]),
})

declare module '@tanstack/react-router' {
    interface Register {
        router: typeof router
    }
}
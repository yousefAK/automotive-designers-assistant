import {createRootRoute, createRoute, createRouter, redirect} from "@tanstack/react-router";
import {LoginPage} from "@/pages/login/login.page.tsx";
import {ProjectsPage} from "@/pages/projects/projects.page.tsx";
import {useAuthStore} from "@/stores/auth.store.ts";
import {Layout} from "@/components/layout/layout.tsx";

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

const authenticatedRoute = createRoute({
    getParentRoute: () => rootRoute,
    id: 'authenticated',
    beforeLoad: () => {
        if (!useAuthStore.getState().token) {
            throw redirect({ to: '/login' })
        }
    },
    component: Layout, // layout applied for every page that needs login
})

const projectsRoute = createRoute({
    getParentRoute: () => authenticatedRoute,
    path: '/projects',
    component: ProjectsPage,
})

export const router = createRouter({
    routeTree: rootRoute.addChildren([
        homeRoute,
        loginRoute,
        authenticatedRoute.addChildren([projectsRoute]),
    ]),
})

declare module '@tanstack/react-router' {
    interface Register {
        router: typeof router
    }
}
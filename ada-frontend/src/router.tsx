import {createRootRoute, createRoute, createRouter} from "@tanstack/react-router";
import {LoginPage} from "@/pages/login/login.page.tsx";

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

export const router = createRouter({
    routeTree: rootRoute.addChildren([
        homeRoute,
        loginRoute,
    ]),
})

declare module '@tanstack/react-router' {
    interface Register {
        router: typeof router
    }
}
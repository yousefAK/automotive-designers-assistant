import { useQuery } from '@tanstack/react-query'
import { Button } from '@/components/ui/button'
import { useAuthStore } from '@/stores/auth.store'
import {getCurrentUser} from "@/backend-api/user/user.api.tsx";
import {Outlet, useNavigate} from "@tanstack/react-router";

/** Layout for every page that is authenticated */
export function Layout() {
    const logout = useAuthStore((state) => state.logout)

    const navigate = useNavigate()

    function handleLogout() {
        logout()
        navigate({ to: '/login' })
    }

    const { data: user } = useQuery({
        queryKey: ['current-user'],
        queryFn: getCurrentUser,
    })

    return (
        <>
            <span className="text-sm text-muted-foreground">{user?.name}</span>
            <Button variant="outline" onClick={handleLogout}>
                Log out
            </Button>

            {/* Render the client routes*/}
            <Outlet />
        </>
    )
}

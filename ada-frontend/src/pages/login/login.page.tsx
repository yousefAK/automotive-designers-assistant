import {Input} from "@/components/ui/input.tsx";
import {Label} from "@/components/ui/label.tsx";
import {Button} from "@/components/ui/button.tsx";
import type {FormEvent} from "react";
import {useMutation} from "@tanstack/react-query";
import {login} from "@/backend-api/auth/login.api.tsx";
import {useAuthStore} from "@/stores/auth.store.ts";
import {useNavigate} from "@tanstack/react-router";

export function LoginPage() {
    const saveToken = useAuthStore((state) => state.saveToken)
    const navigate = useNavigate();

    const loginMutation = useMutation({
        mutationFn: login,
        // Save the token in the store, and open the projects page
        onSuccess: ({ accessToken }) => {
            saveToken(accessToken)
            console.log(accessToken)
            navigate({ to: '/projects' });
        },
    })

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        const form = new FormData(event.currentTarget)
        loginMutation.mutate({
            email: String(form.get('email')),
            password: String(form.get('password')),
        })
    }

    return (
        <main>
            <form onSubmit={handleSubmit}>
                <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                    />
                </div>

                <div>
                    <Label htmlFor="password">Password</Label>
                    <Input
                        id="password"
                        name="password"
                        type="password"
                        required
                    />
                </div>

                <Button
                    type="submit"
                >
                    login in
                </Button>

                {/* TODO specific errors and validation for the login */}
                {loginMutation.isError && (
                    <div>
                        Something goes wrong on login
                    </div>
                )}
            </form>
        </main>
    )
}

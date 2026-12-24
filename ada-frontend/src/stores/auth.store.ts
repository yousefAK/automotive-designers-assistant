import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AuthState {
    token: string | null
    saveToken: (token: string) => void
    logout: () => void
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            token: null,
            saveToken: (token) => set({ token }),
            logout: () => set({ token: null }),
        }),
        { name: 'auth' },
    ),
)

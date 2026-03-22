import { create } from "zustand";
import { persist } from "zustand/middleware";
import { jwtDecode } from "jwt-decode";
import { UserRole } from "@/types/user";

interface DecodedToken {
    sub: string;
    email: string;
    fullName: string;
    exp: number;
    "http://schemas.microsoft.com/ws/2008/06/identity/claims/role": string;
}

interface User {
    id: string;
    email: string;
    fullName: string;
    role: UserRole;
}

interface AuthState {
    token: string | null;
    role: UserRole | null;
    user: User | null;
    setAuth: (token: string) => void;
    logout: () => void;
}

let logoutTimer: NodeJS.Timeout | null = null;

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            token: null,
            role: null,
            user: null,

            setAuth: (token: string) => {
                const decoded = jwtDecode<DecodedToken>(token);

                const role = decoded[
                    "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
                    ] as UserRole;

                const expiresAt = decoded.exp * 1000;
                const timeLeft = expiresAt - Date.now();

                if (timeLeft <= 0) {
                    set({ token: null, role: null, user: null });
                    return;
                }

                if (logoutTimer) {
                    clearTimeout(logoutTimer);
                }

                logoutTimer = setTimeout(() => {
                    set({ token: null, role: null, user: null });
                }, timeLeft);

                set({
                    token,
                    role,
                    user: {
                        id: decoded.sub,
                        email: decoded.email,
                        fullName: decoded.fullName,
                        role,
                    },
                });
            },

            logout: () => {
                if (logoutTimer) {
                    clearTimeout(logoutTimer);
                }

                set({
                    token: null,
                    role: null,
                    user: null,
                });
            },
        }),
        {
            name: "auth-storage",
        }
    )
);
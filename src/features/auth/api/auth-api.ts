import type {
    AuthResponse,
    LoginCredentials,
    RegisterCredentials,
} from "@/features/auth"
import { apiFetch } from "@/shared/api"

type AuthApi = {
    login: (credentials: LoginCredentials) => Promise<AuthResponse>
    register: (credentials: RegisterCredentials) => Promise<AuthResponse>
    verifyEmail: (token: string) => Promise<void>
    resendVerificationEmail: (email: string) => Promise<void>
}

const AUTH_BASE_URL = "auth"

export const authApi: AuthApi = {
    login: (credentials) =>
        apiFetch<AuthResponse>(`${AUTH_BASE_URL}/login`, {
            method: "POST",
            body: JSON.stringify(credentials),
        }),
    register: (credentials) =>
        apiFetch<AuthResponse>(`${AUTH_BASE_URL}/register`, {
            method: "POST",
            body: JSON.stringify(credentials),
        }),
    verifyEmail: (token) =>
        apiFetch(`${AUTH_BASE_URL}/verify-email`, {
            method: "POST",
            body: JSON.stringify({ token }),
        }),
    resendVerificationEmail: async (email: string) =>
        apiFetch(`${AUTH_BASE_URL}/resend-verification`, {
            method: "POST",
            body: JSON.stringify({ email }),
        }),
}

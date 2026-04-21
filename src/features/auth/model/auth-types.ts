export interface AuthResponse {
    access_token: string
    refresh_token: string
    expires_in: number
    token_type: string
}

export type LoginCredentials = {
    login: string
    password: string
}

export type RegisterCredentials = {
    username: string
    email: string
    password: string
    confirmPassword: string
}

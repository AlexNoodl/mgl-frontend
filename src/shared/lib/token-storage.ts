export const ACCESS_TOKEN = "access-token"
export const REFRESH_TOKEN = "refresh-token"
export const AUTH_USER = "auth-user"

function isBrowser(): boolean {
    return typeof window !== "undefined"
}

export function getAccessToken(): string | null {
    if (!isBrowser()) return null
    return localStorage.getItem(ACCESS_TOKEN)
}

export function getRefreshToken(): string | null {
    if (!isBrowser()) return null
    return localStorage.getItem(REFRESH_TOKEN)
}

export function setTokens(accessToken: string, refreshToken: string): void {
    if (!isBrowser()) return
    localStorage.setItem(ACCESS_TOKEN, accessToken)
    localStorage.setItem(REFRESH_TOKEN, refreshToken)
}

export function clearTokens(): void {
    if (!isBrowser()) return
    localStorage.removeItem(ACCESS_TOKEN)
    localStorage.removeItem(REFRESH_TOKEN)
    localStorage.removeItem(AUTH_USER)
}

import {
    clearTokens,
    getAccessToken,
    getRefreshToken,
    setTokens,
} from "@/shared/lib"

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3001/api"

export type ApiError = {
    message: string
    status: number
}

let refreshPromise: Promise<boolean> | null = null

async function refreshTokens(): Promise<boolean> {
    const refreshToken = getRefreshToken()
    if (!refreshToken) return false

    try {
        const response = await fetch(`${BASE_URL}/v1/refresh`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ refresh_token: refreshToken }),
        })

        if (!response.ok) {
            clearTokens()
            return false
        }

        const data = await response.json()
        setTokens(data.access_token, data.refresh_token)
        return true
    } catch {
        clearTokens()
        return false
    }
}

function buildHeaders(options: RequestInit): Headers {
    const headers = new Headers(options.headers)

    if (!headers.has("Content-Type")) {
        headers.set("Content-Type", "application/json")
    }

    const token = getAccessToken()
    if (token) {
        headers.set("Authorization", `Bearer ${token}`)
    }

    return headers
}

export async function apiFetch<T>(
    endpoint: string,
    options: RequestInit = {},
): Promise<T> {
    const url = `${BASE_URL}${endpoint}`
    const headers = buildHeaders(options)

    const response = await fetch(url, { ...options, headers })

    if (response.status === 401 && getRefreshToken()) {
        if (!refreshPromise) {
            refreshPromise = refreshTokens().finally(() => {
                refreshPromise = null
            })
        }

        const refreshed = await refreshPromise

        if (refreshed) {
            const retryHeaders = buildHeaders(options)
            const retryResponse = await fetch(url, {
                ...options,
                headers: retryHeaders,
            })

            if (!retryResponse.ok) {
                const errorData = await retryResponse.json().catch(() => ({}))
                throw {
                    message:
                        errorData.message || "Произошла ошибка при запросе",
                    status: retryResponse.status,
                } as ApiError
            }

            if (retryResponse.status === 204) return {} as T
            return retryResponse.json()
        }

        throw {
            message: "Сессия истекла. Войдите снова.",
            status: 401,
        } as ApiError
    }

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw {
            message: errorData.message || "Произошла ошибка при запросе",
            status: response.status,
        } as ApiError
    }

    if (response.status === 204) return {} as T

    return response.json()
}

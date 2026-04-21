"use client"

import { useMutation } from "@tanstack/react-query"
import { authApi, type LoginCredentials, useAuthStore } from "@/features/auth"
import { useRouter } from "@/i18n/routing"
import { setTokens } from "@/shared/lib"

export function useLogin() {
    const router = useRouter()
    const setIsAuthorized = useAuthStore((state) => state.setIsUserAuthorized)

    return useMutation({
        mutationFn: (data: LoginCredentials) => authApi.login(data),
        onSuccess: (data) => {
            setTokens(data.access_token, data.refresh_token)
            setIsAuthorized(true)

            router.back()
        },
        onError: (error: Error) => {
            console.error("Ошибка входа", error)
        },
    })
}

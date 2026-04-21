"use client"

import { useMutation, useQuery } from "@tanstack/react-query"
import { authApi } from "@/features/auth"

export function useVerifyEmail({ token }: { token: string }) {
    return useQuery({
        queryKey: ["verify-email", token],
        queryFn: () => authApi.verifyEmail(token),
        enabled: !!token,
        retry: false,
    })
}

export function useResendVerificationEmail() {
    return useMutation({
        mutationFn: async (email: string) =>
            authApi.resendVerificationEmail(email),
        onSuccess: () => {
            console.log("Письмо с подтверждением было отправлено повторно")
        },
        onError: (error: Error) => {
            console.error(
                "Ошибка при повторной отправке письма с подтверждением",
                error,
            )
        },
    })
}

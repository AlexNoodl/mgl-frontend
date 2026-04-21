"use client"

import { RegisterConfirm, useAuthStore, useVerifyEmail } from "@/features/auth"
import { useUserStore } from "@/entities/user"

type Props = {
    token: string
}

export function VerifyEmailChecker({ token }: Props) {
    const { isLoading, isError } = useVerifyEmail({ token })
    const { registrationEmail } = useAuthStore()

    if (isLoading) return <div>Загрузка</div>

    if (isError)
        return <RegisterConfirm status="error" email={registrationEmail} />

    return <RegisterConfirm status="success" />
}

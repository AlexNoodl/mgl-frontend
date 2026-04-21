"use client"

import {
    RegisterConfirm,
    useAuthStore,
    VerifyEmailChecker,
} from "@/features/auth"
import { useUserStore } from "@/entities/user"

type Props = {
    token?: string
}

export function VerifyEmailClient({ token }: Props) {
    const { registrationEmail } = useAuthStore()

    if (!token)
        return <RegisterConfirm status="default" email={registrationEmail} />

    return <VerifyEmailChecker token={token} />
}

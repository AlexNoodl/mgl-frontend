import { useMutation } from "@tanstack/react-query"
import {
    authApi,
    type RegisterCredentials,
    useAuthStore,
} from "@/features/auth"
import { ROUTES } from "@/shared/constants"
import { useRouter } from "@/i18n/routing"
import { useUserStore } from "@/entities/user"

export function useRegister() {
    const router = useRouter()
    const setEmail = useAuthStore((state) => state.setRegistrationEmail)

    return useMutation({
        mutationFn: async (data: RegisterCredentials) => authApi.register(data),
        onSuccess: (_, variables) => {
            setEmail(variables.email)
            router.push(ROUTES.VERIFY_EMAIL)
        },
        onError: (error: Error) => {
            console.error("Ошибка регистрации", error)
        },
    })
}

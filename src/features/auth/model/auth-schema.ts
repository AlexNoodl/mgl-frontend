import { z } from "zod"
import {
    CONFIRM_PATTERN_ERROR,
    EMAIL_PATTERN_ERROR,
    LOGIN_PATTERN_ERROR,
    MAX_LOGIN_LENGTH,
    MAX_PASSWORD_LENGTH,
    MIN_LOGIN_LENGTH,
    MIN_PASSWORD_LENGTH,
    PASSWORD_PATTERN_ERROR,
} from "@/features/auth"
import type { FieldPath, FieldValues } from "react-hook-form"

export const loginSchema = z.object({
    login: z
        .string()
        .min(MIN_LOGIN_LENGTH, LOGIN_PATTERN_ERROR)
        .max(MAX_LOGIN_LENGTH, LOGIN_PATTERN_ERROR),
    password: z
        .string()
        .min(MIN_PASSWORD_LENGTH, PASSWORD_PATTERN_ERROR)
        .max(MAX_PASSWORD_LENGTH, PASSWORD_PATTERN_ERROR),
})

export const registerSchema = loginSchema
    .omit({ login: true })
    .extend({
        username: z
            .string()
            .min(MIN_LOGIN_LENGTH, LOGIN_PATTERN_ERROR)
            .max(MAX_LOGIN_LENGTH, LOGIN_PATTERN_ERROR),
        email: z.email(EMAIL_PATTERN_ERROR),
        confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: CONFIRM_PATTERN_ERROR,
        path: ["confirmPassword"],
    })

export type LoginFormSchema = z.infer<typeof loginSchema>
export type RegisterFormSchema = z.infer<typeof registerSchema>

export type FormField<T extends FieldValues> = {
    id: string
    name: FieldPath<T>
    placeholder: string
    type: string
}

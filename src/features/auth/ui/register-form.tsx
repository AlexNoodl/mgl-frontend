"use client"

import { useForm } from "react-hook-form"
import {
    AuthField,
    type FormField,
    type RegisterFormSchema,
    registerSchema,
    useRegister,
} from "@/features/auth"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button, Field, FieldGroup } from "@/shared/shadcn/ui"
import { useTranslations } from "next-intl"

export function RegisterForm() {
    const t = useTranslations("AuthPage")
    const form = useForm<RegisterFormSchema>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            username: "",
            email: "",
            password: "",
            confirmPassword: "",
        },
    })
    const { mutate } = useRegister()

    const onSubmit = (data: RegisterFormSchema) => mutate(data)

    const formFields: FormField<RegisterFormSchema>[] = [
        {
            id: "register-form-login",
            name: "username",
            placeholder: t("usernamePlaceholder"),
            type: "text",
        },
        {
            id: "register-form-email",
            name: "email",
            placeholder: t("emailPlaceholder"),
            type: "email",
        },
        {
            id: "register-form-password",
            name: "password",
            placeholder: t("passwordPlaceholder"),
            type: "password",
        },
        {
            id: "register-form-confirmPassword",
            name: "confirmPassword",
            placeholder: t("confirmPasswordPlaceholder"),
            type: "password",
        },
    ]
    return (
        <form id="register-form" onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
                {formFields.map((formField) => (
                    <AuthField<RegisterFormSchema>
                        key={formField.id}
                        form={form}
                        formField={formField}
                    />
                ))}
            </FieldGroup>

            <Field className="mt-18">
                <Button
                    size="login"
                    type="submit"
                    form="register-form"
                    disabled={form.formState.isSubmitting}
                >
                    {t("registerText")}
                </Button>
            </Field>
        </form>
    )
}

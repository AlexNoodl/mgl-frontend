"use client"

import { Button, Field, FieldGroup } from "@/shared/shadcn/ui"
import {
    AuthField,
    type FormField,
    type LoginFormSchema,
    loginSchema,
    useLogin,
} from "@/features/auth"
import { zodResolver } from "@hookform/resolvers/zod"
import { useTranslations } from "next-intl"
import { useForm } from "react-hook-form"

export function LoginForm() {
    const t = useTranslations("AuthPage")
    const { mutate } = useLogin()
    const form = useForm<LoginFormSchema>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            login: "",
            password: "",
        },
    })

    function onSubmit(data: LoginFormSchema) {
        mutate(data)
    }

    const formFields: FormField<LoginFormSchema>[] = [
        {
            id: "login-form-login",
            name: "login",
            placeholder: t("loginPlaceholder"),
            type: "text",
        },
        {
            id: "login-form-password",
            name: "password",
            placeholder: t("passwordPlaceholder"),
            type: "password",
        },
    ]

    return (
        <form id="login-form" onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup className="flex flex-col gap-x-4">
                {formFields.map((formField) => (
                    <AuthField<LoginFormSchema>
                        key={formField.id}
                        form={form}
                        formField={formField}
                    />
                ))}
            </FieldGroup>

            <Field className="mt-18">
                <Button size="login" type="submit" form="login-form">
                    {t("loginText")}
                </Button>
            </Field>
        </form>
    )
}

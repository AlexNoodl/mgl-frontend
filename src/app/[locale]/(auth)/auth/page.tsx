"use client"

import { BackButton, TypographyH2 } from "@/shared/ui"
import { LoginForm, RegisterForm, useAuthStore } from "@/features/auth"
import { useTranslations } from "next-intl"

export default function Page() {
    const t = useTranslations("AuthPage")
    const { isLogin, setIsLogin } = useAuthStore()

    return (
        <div className="w-90 mx-auto my-25">
            <BackButton />

            <TypographyH2 className=" mt-4">
                {isLogin ? t("loginText") : t("registerText")}
            </TypographyH2>
            <p className="font-normal text-sm mt-4">
                или&nbsp;
                <span
                    className="text-text-link cursor-pointer"
                    onClick={() => setIsLogin(!isLogin)}
                >
                    {isLogin
                        ? t("registerText").toLowerCase()
                        : t("loginText").toLowerCase()}
                </span>
            </p>

            <div className="mt-10">
                {isLogin ? <LoginForm /> : <RegisterForm />}
            </div>
        </div>
    )
}

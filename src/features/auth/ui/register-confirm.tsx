"use client"

import { TypographyH1 } from "@/shared/ui"
import { Image } from "next/dist/client/image-component"
import { Button } from "@/shared/shadcn/ui"
import { useTranslations } from "next-intl"
import { Link } from "@/i18n/routing"
import { useResendVerificationEmail } from "@/features/auth"

type Props = {
    status: "default" | "error" | "success"
    email?: string
}

export function RegisterConfirm({ status, email }: Props) {
    const t = useTranslations("VerifyEmailPage")
    const { mutate } = useResendVerificationEmail()

    const resendEmail = () => mutate(email!)

    return (
        <div className="w-90 mx-auto my-25">
            <TypographyH1 type="h2" className="mt-4">{t(`${status}.title`)}</TypographyH1>
            <p className="font-normal text-sm mt-4">
                {t(`${status}.description`)} {status === "default" && email}
            </p>
            {status === "success" && (
                <Image
                    src="/welcome.webp"
                    alt="welcome"
                    width={251}
                    height={250}
                    className="mt-10 mx-auto"
                />
            )}
            {status === "error" ? (
                <Button size="login" className="mt-10" onClick={resendEmail}>
                    {t("buttons.resend")}
                </Button>
            ) : (
                <Button className="mt-10" size="login" type="button">
                    <Link href="/">{t("buttons.goToMain")}</Link>
                </Button>
            )}
        </div>
    )
}

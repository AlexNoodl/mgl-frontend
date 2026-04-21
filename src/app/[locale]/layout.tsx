import { NextIntlClientProvider, hasLocale } from "next-intl"
import { notFound } from "next/navigation"
import { routing } from "@/i18n/routing"
import type { ReactNode } from "react"
import { Providers } from "@/app/[locale]/providers"

type Props = {
    children: ReactNode
    params: Promise<{ locale: string }>
}

export default async function LocaleLayout({ children, params }: Props) {
    const { locale } = await params
    if (!hasLocale(routing.locales, locale)) {
        notFound()
    }

    return (
        <NextIntlClientProvider locale={locale}>
            <Providers>{children}</Providers>
        </NextIntlClientProvider>
    )
}

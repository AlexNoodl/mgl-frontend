import type { ReactNode } from "react"
import { Header } from "@/widgets/header"

export default function MainLayout({
    children,
}: Readonly<{
    children: ReactNode
}>) {
    return (
        <>
            <Header />
            <main>{children}</main>
        </>
    )
}

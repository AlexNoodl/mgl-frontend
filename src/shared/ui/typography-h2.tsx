import type { ReactNode } from "react"
import { cn } from "@/shared/lib"


export function TypographyH2({ children, className }: { children: ReactNode, className?: string }) {
    return (
        <h2 className={cn("font-semibold text-[32px]", className)}>
            {children}
        </h2>
    )
}

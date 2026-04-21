import type { ReactNode } from "react"
import { cn } from "@/shared/lib"

export function TypographyH1({ children, className }: { children: ReactNode, className?: string }) {
    return <h1 className={cn("font-semibold text-[40px]", className)}>{children}</h1>
}

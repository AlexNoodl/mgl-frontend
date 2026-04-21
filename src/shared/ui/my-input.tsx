import type { ComponentProps } from "react"
import { Input } from "@/shared/shadcn/ui"

export function MyInput({ type, ...props }: ComponentProps<"input">) {
    return (
        <Input
            type={type}
            {...props}
            className="py-0 h-10! w-full px-3 rounded-2xl bg-background! text-sm placeholder:text-neutral-500"
        />
    )
}

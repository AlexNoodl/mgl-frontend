"use client"

import { useRouter } from "@/i18n/routing"
import { Button } from "@/shared/shadcn/ui"
import { ROUTES } from "@/shared/constants"
import { Icon } from "@/shared/ui/icon"

export function BackButton() {
    const router = useRouter()

    function handleClick() {
        if (window.history.length <= 1) {
            router.push(ROUTES.MAIN)
        } else {
            router.back()
        }
    }

    return (
        <Button
            variant="ghost"
            className="px-1! py-2! h-10 w-8 border-none"
            onClick={handleClick}
        >
            <Icon name="arrow-left" size={24} />
        </Button>
    )
}

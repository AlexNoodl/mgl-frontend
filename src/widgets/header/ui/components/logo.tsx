import { Icon } from "@/shared/ui"

export function Logo() {
    return (
        <div className="flex w-23.25 items-center gap-5">
            <div className="size-6">
                <Icon size={24} name="logo" />
            </div>

            <p className="font-semibold text-[32px]">mgl</p>
        </div>
    )
}

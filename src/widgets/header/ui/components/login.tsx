import { buttonVariants } from "@/shared/shadcn/ui"
import { cn } from "@/shared/lib/utils"
import { Link } from "@/i18n/routing"
import { Icon } from "@/shared/ui"

export function Login() {
    return (
        <Link
            href="/auth"
            className={cn(
                buttonVariants({ variant: "ghost" }),
                'pl-1.5! pr-5! w-26.75 h-13 text-base font-normal"',
            )}
        >
            <Icon name="sign-up" className="box-content p-2.5" size={24} />
            Войти
        </Link>
    )
}

import type { SVGProps } from "react"

export const ICON_NAMES = [
    "logo",
    "heart",
    "heart-outline",
    "library",
    "sign-up",
    "meta-critic",
    "more",
    "open-critic",
    "profile",
    "search",
    "slash",
    "arrow-left",
    "eye",
    "chevron-up",
    "chevron-down",
    "filter",
    "arrow-up-down",
    "check",
    "plus",
    "platform-nintendo",
    "platform-pc",
    "platform-playstation",
    "platform-xbox",
] as const

export type IconName = (typeof ICON_NAMES)[number]

type Props = SVGProps<SVGSVGElement> & {
    name: IconName
    size?: number
}

export function Icon({ name, size, width, height, ...props }: Props) {
    const w = size ?? width ?? 24
    const h = size ?? height ?? 24

    return (
        <svg width={w} height={h} {...props}>
            <use href={`/sprite.svg#${name}`} />
        </svg>
    )
}


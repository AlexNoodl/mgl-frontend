import "@testing-library/jest-dom"
import React from "react"
import { vi } from "vitest"

// Mock next-intl
vi.mock("next-intl", () => ({
    useTranslations: () => (key: string, opts?: Record<string, unknown>) => {
        if (opts?.releaseDate instanceof Date) {
            return opts.releaseDate.getFullYear().toString()
        }
        return key
    },
    useLocale: () => "ru",
}))

// Mock next/link
vi.mock("next/link", () => ({
    default: ({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) =>
        React.createElement("a", { href, className }, children),
}))

// Mock next/navigation
vi.mock("next/navigation", () => ({
    useRouter: () => ({ push: vi.fn(), back: vi.fn(), replace: vi.fn() }),
    usePathname: () => "/",
    useSearchParams: () => new URLSearchParams(),
}))

// Mock @i18n routing (project-level next-intl routing)
vi.mock("@/i18n/routing", () => ({
    useRouter: () => ({ push: vi.fn(), back: vi.fn(), replace: vi.fn() }),
    Link: ({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) =>
        React.createElement("a", { href, className }, children),
}))

// Mock next/image (used as next/dist/client/image-component)
vi.mock("next/dist/client/image-component", () => ({
    Image: ({ src, alt, width, height, className, fill }: { src: string; alt: string; width?: number; height?: number; className?: string; fill?: boolean }) =>
        React.createElement("img", { src, alt, width, height, className, "data-fill": fill }),
}))


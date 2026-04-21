import React from "react"
import { describe, it, expect, vi } from "vitest"
import { render, screen, fireEvent } from "@testing-library/react"
import { BackButton } from "./back-button"

const mockPush = vi.fn()
const mockBack = vi.fn()

vi.mock("@/i18n/routing", () => ({
    useRouter: () => ({ push: mockPush, back: mockBack, replace: vi.fn() }),
    Link: ({ href, children }: { href: string; children: React.ReactNode }) => (
        <a href={href}>{children}</a>
    ),
}))

describe("BackButton", () => {
    it("рендерит кнопку", () => {
        render(<BackButton />)
        expect(screen.getByRole("button")).toBeInTheDocument()
    })

    it("при window.history.length > 1 вызывает router.back()", () => {
        Object.defineProperty(window, "history", {
            value: { length: 5 },
            writable: true,
        })

        render(<BackButton />)
        fireEvent.click(screen.getByRole("button"))
        expect(mockBack).toHaveBeenCalled()
    })

    it("при window.history.length <= 1 вызывает router.push на главную", () => {
        Object.defineProperty(window, "history", {
            value: { length: 1 },
            writable: true,
        })

        render(<BackButton />)
        fireEvent.click(screen.getByRole("button"))
        expect(mockPush).toHaveBeenCalledWith("/")
    })
})


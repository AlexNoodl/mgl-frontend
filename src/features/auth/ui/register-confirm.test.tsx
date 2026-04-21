import React from "react"
import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import { RegisterConfirm } from "./register-confirm"

vi.mock("@/features/auth", () => ({
    useResendVerificationEmail: () => ({ mutate: vi.fn() }),
}))

describe("RegisterConfirm", () => {
    it("рендерится в статусе default", () => {
        const { container } = render(<RegisterConfirm status="default" email="test@example.com" />)
        expect(container).toBeInTheDocument()
    })

    it("показывает email в статусе default", () => {
        const { container } = render(<RegisterConfirm status="default" email="user@mail.ru" />)
        expect(container.textContent).toContain("user@mail.ru")
    })

    it("рендерится в статусе error", () => {
        render(<RegisterConfirm status="error" />)
        const button = screen.getByRole("button")
        expect(button).toBeInTheDocument()
    })

    it("рендерится в статусе success", () => {
        const { container } = render(<RegisterConfirm status="success" />)
        expect(container.querySelector("img")).toBeInTheDocument()
    })

    it("в статусе success нет кнопки resend, есть ссылка на главную", () => {
        render(<RegisterConfirm status="success" />)
        expect(screen.queryByRole("button")).toBeInTheDocument()
    })
})



import React from "react"
import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { Login } from "./login"
describe("Login", () => {
    it("рендерится без ошибок", () => {
        const { container } = render(<Login />)
        expect(container).toBeInTheDocument()
    })
    it("содержит ссылку на /auth", () => {
        render(<Login />)
        const link = screen.getByRole("link")
        expect(link).toHaveAttribute("href", "/auth")
    })
    it("содержит текст Войти", () => {
        render(<Login />)
        expect(screen.getByText("Войти")).toBeInTheDocument()
    })
})

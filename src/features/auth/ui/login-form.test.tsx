import React from "react"
import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import { LoginForm } from "./login-form"

vi.mock("@/features/auth", async (importOriginal) => {
    const actual = await importOriginal<typeof import("@/features/auth")>()
    return {
        ...actual,
        useLogin: () => ({ mutate: vi.fn() }),
        AuthField: ({ formField }: { formField: { placeholder: string } }) =>
            React.createElement("input", { placeholder: formField.placeholder }),
    }
})

describe("LoginForm", () => {
    it("рендерится без ошибок", () => {
        const { container } = render(<LoginForm />)
        expect(container).toBeInTheDocument()
    })

    it("рендерит форму с id login-form", () => {
        const { container } = render(<LoginForm />)
        const form = container.querySelector("form#login-form")
        expect(form).toBeInTheDocument()
    })

    it("содержит кнопку submit", () => {
        render(<LoginForm />)
        const button = screen.getByRole("button")
        expect(button).toHaveAttribute("type", "submit")
    })
})



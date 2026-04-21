import React from "react"
import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { MyInput } from "./my-input"

describe("MyInput", () => {
    it("рендерит input элемент", () => {
        render(<MyInput />)
        expect(screen.getByRole("textbox")).toBeInTheDocument()
    })

    it("передаёт placeholder", () => {
        render(<MyInput placeholder="Введите текст" />)
        expect(screen.getByPlaceholderText("Введите текст")).toBeInTheDocument()
    })

    it("передаёт type password", () => {
        const { container } = render(<MyInput type="password" />)
        const input = container.querySelector("input")
        expect(input).toHaveAttribute("type", "password")
    })

    it("передаёт value", () => {
        render(<MyInput readOnly value="тест" />)
        expect(screen.getByDisplayValue("тест")).toBeInTheDocument()
    })

    it("передаёт disabled", () => {
        render(<MyInput disabled />)
        expect(screen.getByRole("textbox")).toBeDisabled()
    })
})


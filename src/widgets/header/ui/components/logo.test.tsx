import React from "react"
import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { Logo } from "./logo"
describe("Logo", () => {
    it("рендерится без ошибок", () => {
        const { container } = render(<Logo />)
        expect(container).toBeInTheDocument()
    })
    it("содержит текст mgl", () => {
        render(<Logo />)
        expect(screen.getByText("mgl")).toBeInTheDocument()
    })
    it("рендерит SVG иконку", () => {
        const { container } = render(<Logo />)
        expect(container.querySelector("svg")).toBeInTheDocument()
    })
})

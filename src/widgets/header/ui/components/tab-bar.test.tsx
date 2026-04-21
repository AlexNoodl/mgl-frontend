import React from "react"
import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { TabBar } from "./tab-bar"

describe("TabBar", () => {
    it("рендерится без ошибок", () => {
        const { container } = render(<TabBar favoritesCount={5} libraryCount={10} />)
        expect(container).toBeInTheDocument()
    })

    it("показывает счётчик избранного если favoritesCount > 0", () => {
        render(<TabBar favoritesCount={32} libraryCount={0} />)
        expect(screen.getByText("32")).toBeInTheDocument()
    })

    it("показывает счётчик библиотеки если libraryCount > 0", () => {
        render(<TabBar favoritesCount={0} libraryCount={185} />)
        expect(screen.getByText("185")).toBeInTheDocument()
    })

    it("не показывает счётчик избранного если favoritesCount = 0", () => {
        render(<TabBar favoritesCount={0} libraryCount={0} />)
        expect(screen.queryByText("0")).not.toBeInTheDocument()
    })

    it("показывает оба счётчика одновременно", () => {
        render(<TabBar favoritesCount={5} libraryCount={10} />)
        expect(screen.getByText("5")).toBeInTheDocument()
        expect(screen.getByText("10")).toBeInTheDocument()
    })

    it("рендерит 4 кнопки", () => {
        const { container } = render(<TabBar favoritesCount={0} libraryCount={0} />)
        const buttons = container.querySelectorAll("button")
        expect(buttons.length).toBe(4)
    })
})


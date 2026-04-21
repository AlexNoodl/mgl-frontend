import { describe, expect, it } from "vitest"
import { render } from "@testing-library/react"
import { TypographyH2 } from "./typography-h2"

describe("Typography", () => {
    it("рендерит children", () => {
        const { getByText, container } = render(
            <TypographyH2>Привет</TypographyH2>,
        )
        expect(getByText("Привет")).toBeTruthy()

        expect(container.querySelector("h2")).toBeTruthy()
    })

    it("объединяет кастомный className с дефолтным", () => {
        const { container } = render(
            <TypographyH2 className="custom-class">Текст</TypographyH2>,
        )
        const el = container.firstElementChild
        expect(el?.className).toContain("custom-class")
        expect(el?.className).toContain("font-semibold")
    })
})

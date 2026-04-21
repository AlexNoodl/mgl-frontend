import { describe, expect, it } from "vitest"
import { render } from "@testing-library/react"
import { TypographyH1 } from "./typography-h1"

describe("Typography", () => {
    it("рендерит children", () => {
        const { getByText, container } = render(<TypographyH1>Привет</TypographyH1>)
        expect(getByText("Привет")).toBeTruthy()

        expect(container.querySelector("h1")).toBeTruthy()
    })

    it("объединяет кастомный className с дефолтным", () => {
        const { container } = render(
            <TypographyH1 className="custom-class">
                Текст
            </TypographyH1>,
        )
        const el = container.firstElementChild
        expect(el?.className).toContain("custom-class")
        expect(el?.className).toContain("font-semibold")
    })
})


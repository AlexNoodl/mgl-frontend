import { describe, expect, it } from "vitest"
import { render } from "@testing-library/react"
import { Icon, ICON_NAMES } from "./icon"

describe("Icon", () => {
    it("рендерит SVG элемент", () => {
        const { container } = render(<Icon name="logo" />)
        const svg = container.querySelector("svg")
        expect(svg).toBeTruthy()
    })

    it("содержит use с правильным href", () => {
        const { container } = render(<Icon name="heart" />)
        const use = container.querySelector("use")
        expect(use?.getAttribute("href")).toBe("/sprite.svg#heart")
    })

    it("применяет дефолтные размеры 24x24", () => {
        const { container } = render(<Icon name="search" />)
        const svg = container.querySelector("svg")
        expect(svg?.getAttribute("width")).toBe("24")
        expect(svg?.getAttribute("height")).toBe("24")
    })

    it("принимает prop size и устанавливает width и height", () => {
        const { container } = render(<Icon name="logo" size={32} />)
        const svg = container.querySelector("svg")
        expect(svg?.getAttribute("width")).toBe("32")
        expect(svg?.getAttribute("height")).toBe("32")
    })

    it("принимает явные width и height", () => {
        const { container } = render(<Icon name="logo" width={16} height={20} />)
        const svg = container.querySelector("svg")
        expect(svg?.getAttribute("width")).toBe("16")
        expect(svg?.getAttribute("height")).toBe("20")
    })

    it("передаёт className на SVG", () => {
        const { container } = render(<Icon name="logo" className="my-icon text-white" />)
        const svg = container.querySelector("svg")
        expect(svg?.classList.contains("my-icon")).toBe(true)
        expect(svg?.classList.contains("text-white")).toBe(true)
    })

    it("передаёт произвольные SVGProps", () => {
        const { container } = render(<Icon name="logo" aria-label="Логотип" role="img" />)
        const svg = container.querySelector("svg")
        expect(svg?.getAttribute("aria-label")).toBe("Логотип")
        expect(svg?.getAttribute("role")).toBe("img")
    })

    it("size имеет приоритет над width/height", () => {
        const { container } = render(<Icon name="logo" size={40} width={20} height={20} />)
        const svg = container.querySelector("svg")
        expect(svg?.getAttribute("width")).toBe("40")
        expect(svg?.getAttribute("height")).toBe("40")
    })

    it("ICON_NAMES содержит все ожидаемые иконки", () => {
        expect(ICON_NAMES).toContain("logo")
        expect(ICON_NAMES).toContain("heart")
        expect(ICON_NAMES).toContain("search")
        expect(ICON_NAMES).toContain("platform-nintendo")
        expect(ICON_NAMES).toContain("platform-xbox")
        expect(ICON_NAMES.length).toBeGreaterThan(0)
    })

    it("рендерит разные иконки корректно", () => {
        for (const name of ["logo", "heart", "search", "filter"] as const) {
            const { container } = render(<Icon name={name} />)
            const use = container.querySelector("use")
            expect(use?.getAttribute("href")).toBe(`/sprite.svg#${name}`)
        }
    })
})


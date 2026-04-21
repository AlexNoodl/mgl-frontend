import { describe, it, expect } from "vitest"
import { cn } from "./utils"

describe("cn (class merge utility)", () => {
    it("объединяет строковые классы", () => {
        expect(cn("foo", "bar")).toBe("foo bar")
    })

    it("убирает undefined и null", () => {
        expect(cn("foo", undefined, null, "bar")).toBe("foo bar")
    })

    it("принимает объект с условиями", () => {
        expect(cn({ active: true, hidden: false })).toBe("active")
    })

    it("объединяет объект и строку", () => {
        expect(cn("base", { active: true })).toBe("base active")
    })

    it("разрешает конфликты Tailwind (последний побеждает)", () => {
        const result = cn("p-4", "p-2")
        expect(result).toBe("p-2")
    })

    it("возвращает пустую строку без аргументов", () => {
        expect(cn()).toBe("")
    })

    it("обрабатывает массивы классов", () => {
        expect(cn(["foo", "bar"])).toBe("foo bar")
    })
})


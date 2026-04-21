import { describe, it, expect } from "vitest"
import { capitalizeFirstLetter } from "./capitalize-first-letter"

describe("capitalizeFirstLetter (Shared Lib)", () => {
    it("должна делать первую букву заглавной", () => {
        expect(capitalizeFirstLetter("game")).toBe("Game")
    })

    it("не должна менять строку, если первая буква уже заглавная", () => {
        expect(capitalizeFirstLetter("Playstation")).toBe("Playstation")
    })

    it("должна возвращать пустую строку при получении пустой строки (Falsy values)", () => {
        expect(capitalizeFirstLetter("")).toBe("")
        // @ts-expect-error - проверка на null, который может быть передан в функцию
        expect(capitalizeFirstLetter(null)).toBe("")
    })

    it("должна корректно работать с кириллицей", () => {
        expect(capitalizeFirstLetter("инди")).toBe("Инди")
    })

    it("не должна портить строки, начинающиеся с цифр", () => {
        expect(capitalizeFirstLetter("3 out of 10")).toBe("3 out of 10")
    })

    it("должна корректно обрабатывать одиночные символы", () => {
        expect(capitalizeFirstLetter("v")).toBe("V")
    })
})

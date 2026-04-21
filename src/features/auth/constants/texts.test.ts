import { describe, it, expect } from "vitest"
import {
    MIN_PASSWORD_LENGTH,
    MAX_PASSWORD_LENGTH,
    MIN_LOGIN_LENGTH,
    MAX_LOGIN_LENGTH,
    PASSWORD_PATTERN_ERROR,
    LOGIN_PATTERN_ERROR,
    EMAIL_PATTERN_ERROR,
    CONFIRM_PATTERN_ERROR,
    AUTH_ERROR,
} from "./texts"

describe("auth constants / texts", () => {
    it("MIN_PASSWORD_LENGTH равен 12", () => {
        expect(MIN_PASSWORD_LENGTH).toBe(12)
    })

    it("MAX_PASSWORD_LENGTH равен 64", () => {
        expect(MAX_PASSWORD_LENGTH).toBe(64)
    })

    it("MIN_LOGIN_LENGTH равен 3", () => {
        expect(MIN_LOGIN_LENGTH).toBe(3)
    })

    it("MAX_LOGIN_LENGTH равен 30", () => {
        expect(MAX_LOGIN_LENGTH).toBe(30)
    })

    it("PASSWORD_PATTERN_ERROR содержит длину пароля", () => {
        expect(PASSWORD_PATTERN_ERROR).toContain("12")
        expect(PASSWORD_PATTERN_ERROR).toContain("64")
    })

    it("LOGIN_PATTERN_ERROR содержит длину логина", () => {
        expect(LOGIN_PATTERN_ERROR).toContain("3")
        expect(LOGIN_PATTERN_ERROR).toContain("30")
    })

    it("EMAIL_PATTERN_ERROR не пустой", () => {
        expect(EMAIL_PATTERN_ERROR.length).toBeGreaterThan(0)
    })

    it("CONFIRM_PATTERN_ERROR не пустой", () => {
        expect(CONFIRM_PATTERN_ERROR.length).toBeGreaterThan(0)
    })

    it("AUTH_ERROR не пустой", () => {
        expect(AUTH_ERROR.length).toBeGreaterThan(0)
    })
})


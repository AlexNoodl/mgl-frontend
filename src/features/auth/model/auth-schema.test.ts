import { describe, it, expect } from "vitest"
import { vi } from "vitest"
import { loginSchema, registerSchema } from "./auth-schema"

// Нужно, так как используем навигацию из i18n
vi.mock("@/features/auth", async () => {
    const texts = await import("@/features/auth/constants/texts")
    return { ...texts }
})

describe("loginSchema", () => {
    it("должна пройти валидацию с корректными данными", () => {
        const result = loginSchema.safeParse({
            login: "player1",
            password: "secure-pass-123!",
        })
        expect(result.success).toBe(true)
    })

    it("должна отклонить слишком короткий логин", () => {
        const result = loginSchema.safeParse({
            login: "ab",
            password: "secure-pass-123!",
        })
        expect(result.success).toBe(false)
    })

    it("должна отклонить слишком длинный логин (>30 символов)", () => {
        const result = loginSchema.safeParse({
            login: "a".repeat(31),
            password: "secure-pass-123!",
        })
        expect(result.success).toBe(false)
    })

    it("должна отклонить слишком короткий пароль (<12 символов)", () => {
        const result = loginSchema.safeParse({
            login: "player1",
            password: "short",
        })
        expect(result.success).toBe(false)
    })

    it("должна отклонить слишком длинный пароль (>64 символов)", () => {
        const result = loginSchema.safeParse({
            login: "player1",
            password: "a".repeat(65),
        })
        expect(result.success).toBe(false)
    })

    it("должна отклонить пустой логин", () => {
        const result = loginSchema.safeParse({
            login: "",
            password: "secure-pass-123!",
        })
        expect(result.success).toBe(false)
    })

    it("должна отклонить пустой пароль", () => {
        const result = loginSchema.safeParse({
            login: "player1",
            password: "",
        })
        expect(result.success).toBe(false)
    })

    it("должна принять минимально допустимый логин (3 символа)", () => {
        const result = loginSchema.safeParse({
            login: "abc",
            password: "secure-pass-123!",
        })
        expect(result.success).toBe(true)
    })

    it("должна принять минимально допустимый пароль (12 символов)", () => {
        const result = loginSchema.safeParse({
            login: "player1",
            password: "a".repeat(12),
        })
        expect(result.success).toBe(true)
    })
})

describe("registerSchema", () => {
    const validData = {
        username: "player1",
        email: "player@example.com",
        password: "secure-pass-123!",
        confirmPassword: "secure-pass-123!",
    }

    it("должна пройти валидацию с корректными данными", () => {
        const result = registerSchema.safeParse(validData)
        expect(result.success).toBe(true)
    })

    it("должна отклонить несовпадающие пароли", () => {
        const result = registerSchema.safeParse({
            ...validData,
            confirmPassword: "other-password!!!!",
        })
        expect(result.success).toBe(false)
    })

    it("должна отклонить невалидный email", () => {
        const result = registerSchema.safeParse({
            ...validData,
            email: "not-an-email",
        })
        expect(result.success).toBe(false)
    })

    it("должна отклонить слишком короткий username", () => {
        const result = registerSchema.safeParse({
            ...validData,
            username: "ab",
        })
        expect(result.success).toBe(false)
    })

    it("должна отклонить слишком длинный username (>30)", () => {
        const result = registerSchema.safeParse({
            ...validData,
            username: "a".repeat(31),
        })
        expect(result.success).toBe(false)
    })

    it("должна отклонить слишком короткий пароль", () => {
        const result = registerSchema.safeParse({
            ...validData,
            password: "short",
            confirmPassword: "short",
        })
        expect(result.success).toBe(false)
    })

    it("должна принять пустой confirmPassword, но отклонить при несовпадении", () => {
        const result = registerSchema.safeParse({
            ...validData,
            confirmPassword: "",
        })
        expect(result.success).toBe(false)
    })
})

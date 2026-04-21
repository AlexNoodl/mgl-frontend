import { describe, it, expect } from "vitest"
import { ROUTES } from "./routes"

describe("ROUTES", () => {
    it("MAIN - главная страница", () => {
        expect(ROUTES.MAIN).toBe("/")
    })

    it("AUTH - страница авторизации", () => {
        expect(ROUTES.AUTH).toBe("/auth")
    })

    it("VERIFY_EMAIL - страница верификации email", () => {
        expect(ROUTES.VERIFY_EMAIL).toBe("/auth/verify-email")
    })

    it("SEARCH - страница поиска", () => {
        expect(ROUTES.SEARCH).toBe("/search")
    })

    it("PROFILE - страница профиля", () => {
        expect(ROUTES.PROFILE).toBe("/profile")
    })

    it("содержит 5 маршрутов", () => {
        expect(Object.keys(ROUTES)).toHaveLength(5)
    })
})


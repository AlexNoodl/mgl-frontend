import { describe, it, expect, beforeEach } from "vitest"
import { useAuthStore } from "./auth-store"

describe("auth-store", () => {
    beforeEach(() => {
        const { setIsLogin, setRegistrationEmail } = useAuthStore.getState()
        setIsLogin(true)
        setRegistrationEmail("")
    })

    it("должен иметь начальное состояние isLogin = true", () => {
        expect(useAuthStore.getState().isLogin).toBe(true)
    })

    it("должен иметь пустой registrationEmail по умолчанию", () => {
        expect(useAuthStore.getState().registrationEmail).toBe("")
    })

    it("должен переключать isLogin", () => {
        useAuthStore.getState().setIsLogin(false)
        expect(useAuthStore.getState().isLogin).toBe(false)

        useAuthStore.getState().setIsLogin(true)
        expect(useAuthStore.getState().isLogin).toBe(true)
    })

    it("должен устанавливать registrationEmail", () => {
        useAuthStore.getState().setRegistrationEmail("test@example.com")
        expect(useAuthStore.getState().registrationEmail).toBe(
            "test@example.com",
        )
    })

    it("должен позволять перезаписать email", () => {
        useAuthStore.getState().setRegistrationEmail("first@mail.com")
        useAuthStore.getState().setRegistrationEmail("second@mail.com")
        expect(useAuthStore.getState().registrationEmail).toBe(
            "second@mail.com",
        )
    })
})

import { describe, it, expect, beforeEach } from "vitest"
import {
    ACCESS_TOKEN,
    REFRESH_TOKEN,
    AUTH_USER,
    getAccessToken,
    getRefreshToken,
    setTokens,
    clearTokens,
} from "./token-storage"

describe("token-storage", () => {
    beforeEach(() => {
        localStorage.clear()
    })

    describe("getAccessToken", () => {
        it("должен вернуть null, если токен не установлен", () => {
            expect(getAccessToken()).toBeNull()
        })

        it("должен вернуть токен из localStorage", () => {
            localStorage.setItem(ACCESS_TOKEN, "my-access-token")
            expect(getAccessToken()).toBe("my-access-token")
        })
    })

    describe("getRefreshToken", () => {
        it("должен вернуть null, если токен не установлен", () => {
            expect(getRefreshToken()).toBeNull()
        })

        it("должен вернуть refresh-токен из localStorage", () => {
            localStorage.setItem(REFRESH_TOKEN, "my-refresh-token")
            expect(getRefreshToken()).toBe("my-refresh-token")
        })
    })

    describe("setTokens", () => {
        it("должен сохранить оба токена в localStorage", () => {
            setTokens("access-123", "refresh-456")

            expect(localStorage.getItem(ACCESS_TOKEN)).toBe("access-123")
            expect(localStorage.getItem(REFRESH_TOKEN)).toBe("refresh-456")
        })

        it("должен перезаписать существующие токены", () => {
            setTokens("old-access", "old-refresh")
            setTokens("new-access", "new-refresh")

            expect(localStorage.getItem(ACCESS_TOKEN)).toBe("new-access")
            expect(localStorage.getItem(REFRESH_TOKEN)).toBe("new-refresh")
        })
    })

    describe("clearTokens", () => {
        it("должен удалить все токены из localStorage", () => {
            localStorage.setItem(ACCESS_TOKEN, "access")
            localStorage.setItem(REFRESH_TOKEN, "refresh")
            localStorage.setItem(AUTH_USER, "user-data")

            clearTokens()

            expect(localStorage.getItem(ACCESS_TOKEN)).toBeNull()
            expect(localStorage.getItem(REFRESH_TOKEN)).toBeNull()
            expect(localStorage.getItem(AUTH_USER)).toBeNull()
        })

        it("не должен падать, если токены отсутствуют", () => {
            expect(() => clearTokens()).not.toThrow()
        })
    })
})


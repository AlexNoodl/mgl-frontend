import { describe, it, expect, vi, beforeEach } from "vitest"
import { authApi } from "./auth-api"

vi.mock("@/shared/api", () => ({
    apiFetch: vi.fn(),
}))

import { apiFetch } from "@/shared/api"
const apiFetchMock = vi.mocked(apiFetch)

describe("authApi", () => {
    beforeEach(() => {
        apiFetchMock.mockReset()
    })

    describe("login", () => {
        it("должен вызвать apiFetch с правильными параметрами", async () => {
            const mockResponse = {
                access_token: "access",
                refresh_token: "refresh",
                expires_in: 3600,
                token_type: "Bearer",
            }
            apiFetchMock.mockResolvedValueOnce(mockResponse)

            const credentials = {
                login: "player1",
                password: "secure-pass-123!",
            }
            const result = await authApi.login(credentials)

            expect(apiFetchMock).toHaveBeenCalledWith("auth/login", {
                method: "POST",
                body: JSON.stringify(credentials),
            })
            expect(result).toEqual(mockResponse)
        })

        it("должен пробросить ошибку от apiFetch", async () => {
            apiFetchMock.mockRejectedValueOnce({
                message: "Неверный логин или пароль",
                status: 401,
            })

            await expect(
                authApi.login({ login: "bad", password: "bad-password!!" }),
            ).rejects.toEqual({
                message: "Неверный логин или пароль",
                status: 401,
            })
        })
    })

    describe("register", () => {
        it("должен вызвать apiFetch с правильными параметрами", async () => {
            const mockResponse = {
                access_token: "access",
                refresh_token: "refresh",
                expires_in: 3600,
                token_type: "Bearer",
            }
            apiFetchMock.mockResolvedValueOnce(mockResponse)

            const credentials = {
                username: "player1",
                email: "player@example.com",
                password: "secure-pass-123!",
                confirmPassword: "secure-pass-123!",
            }
            const result = await authApi.register(credentials)

            expect(apiFetchMock).toHaveBeenCalledWith("auth/register", {
                method: "POST",
                body: JSON.stringify(credentials),
            })
            expect(result).toEqual(mockResponse)
        })
    })

    describe("verifyEmail", () => {
        it("должен вызвать apiFetch с токеном в теле запроса (POST)", async () => {
            apiFetchMock.mockResolvedValueOnce(undefined)

            await authApi.verifyEmail("verify-token-123")

            expect(apiFetchMock).toHaveBeenCalledWith(
                "auth/verify-email",
                {
                    method: "POST",
                    body: JSON.stringify({ token: "verify-token-123" }),
                },
            )
        })
    })

    describe("resendVerificationEmail", () => {
        it("должен вызвать apiFetch с email в теле запроса", async () => {
            apiFetchMock.mockResolvedValueOnce(undefined)

            await authApi.resendVerificationEmail("player@example.com")

            expect(apiFetchMock).toHaveBeenCalledWith("auth/resend-verification", {
                method: "POST",
                body: JSON.stringify({ email: "player@example.com" }),
            })
        })
    })
})

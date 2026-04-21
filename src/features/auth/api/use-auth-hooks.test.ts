import { describe, it, expect, vi } from "vitest"
import { renderHook } from "@testing-library/react"
import React from "react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { useLogin } from "./use-login"
import { useRegister } from "./use-register"
import { useVerifyEmail, useResendVerificationEmail } from "./use-verify-email"

vi.mock("@/features/auth", () => ({
    authApi: {
        login: vi.fn().mockResolvedValue({}),
        register: vi.fn().mockResolvedValue({}),
        verifyEmail: vi.fn().mockResolvedValue({}),
        resendVerificationEmail: vi.fn().mockResolvedValue({}),
    },
    useAuthStore: (selector: (s: any) => any) =>
        selector({
            setIsUserAuthorized: vi.fn(),
            setRegistrationEmail: vi.fn(),
        }),
}))

vi.mock("@/entities/user", () => ({
    useUserStore: (selector: (s: any) => any) =>
        selector({ setUser: vi.fn() }),
}))

vi.mock("@/shared/lib", () => ({
    setTokens: vi.fn(),
    clearTokens: vi.fn(),
    getAccessToken: vi.fn(),
    getRefreshToken: vi.fn(),
    tokenStorage: { get: vi.fn(), set: vi.fn(), clear: vi.fn() },
}))

vi.mock("@/shared/constants", () => ({
    ROUTES: { MAIN: "/", AUTH: "/auth", VERIFY_EMAIL: "/verify-email", SEARCH: "/search", PROFILE: "/profile" },
}))

function createWrapper() {
    const queryClient = new QueryClient({
        defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
    })
    return ({ children }: { children: React.ReactNode }) =>
        React.createElement(QueryClientProvider, { client: queryClient }, children)
}

describe("useLogin", () => {
    it("возвращает mutate функцию", () => {
        const { result } = renderHook(() => useLogin(), { wrapper: createWrapper() })
        expect(result.current.mutate).toBeTypeOf("function")
    })

    it("начальный статус - не загружается", () => {
        const { result } = renderHook(() => useLogin(), { wrapper: createWrapper() })
        expect(result.current.isPending).toBe(false)
    })
})

describe("useRegister", () => {
    it("возвращает mutate функцию", () => {
        const { result } = renderHook(() => useRegister(), { wrapper: createWrapper() })
        expect(result.current.mutate).toBeTypeOf("function")
    })

    it("начальный статус - не загружается", () => {
        const { result } = renderHook(() => useRegister(), { wrapper: createWrapper() })
        expect(result.current.isPending).toBe(false)
    })
})

describe("useVerifyEmail", () => {
    it("возвращает data и статус", () => {
        const { result } = renderHook(() => useVerifyEmail({ token: "test-token" }), {
            wrapper: createWrapper(),
        })
        expect(result.current).toHaveProperty("data")
        expect(result.current).toHaveProperty("isLoading")
    })

    it("не запускается при пустом токене", () => {
        const { result } = renderHook(() => useVerifyEmail({ token: "" }), {
            wrapper: createWrapper(),
        })
        expect(result.current.fetchStatus).toBe("idle")
    })
})

describe("useResendVerificationEmail", () => {
    it("возвращает mutate функцию", () => {
        const { result } = renderHook(() => useResendVerificationEmail(), {
            wrapper: createWrapper(),
        })
        expect(result.current.mutate).toBeTypeOf("function")
    })
})


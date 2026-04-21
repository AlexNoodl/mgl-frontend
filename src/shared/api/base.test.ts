import { describe, it, expect, beforeEach, vi, type Mock } from "vitest"
import { apiFetch, type ApiError } from "./base"
import { ACCESS_TOKEN, REFRESH_TOKEN } from "@/shared/lib"

const fetchMock = vi.fn() as Mock
vi.stubGlobal("fetch", fetchMock)

function jsonResponse(body: unknown, status = 200): Response {
    return {
        ok: status >= 200 && status < 300,
        status,
        json: () => Promise.resolve(body),
        headers: new Headers(),
    } as Response
}

function errorResponse(status: number, body: unknown = {}): Response {
    return {
        ok: false,
        status,
        json: () => Promise.resolve(body),
        headers: new Headers(),
    } as Response
}

describe("apiFetch", () => {
    beforeEach(() => {
        fetchMock.mockReset()
        localStorage.clear()
    })

    it("должен отправить GET-запрос и вернуть данные", async () => {
        fetchMock.mockResolvedValueOnce(jsonResponse({ id: 1, name: "test" }))

        const result = await apiFetch<{ id: number; name: string }>("users/1")

        expect(result).toEqual({ id: 1, name: "test" })
        expect(fetchMock).toHaveBeenCalledOnce()
    })

    it("должен установить Content-Type: application/json по умолчанию", async () => {
        fetchMock.mockResolvedValueOnce(jsonResponse({}))

        await apiFetch("test")

        const headers = fetchMock.mock.calls[0][1].headers as Headers
        expect(headers.get("Content-Type")).toBe("application/json")
    })

    it("не должен перезаписывать пользовательский Content-Type", async () => {
        fetchMock.mockResolvedValueOnce(jsonResponse({}))

        await apiFetch("test", {
            headers: { "Content-Type": "multipart/form-data" },
        })

        const headers = fetchMock.mock.calls[0][1].headers as Headers
        expect(headers.get("Content-Type")).toBe("multipart/form-data")
    })

    it("должен добавить Authorization header при наличии access-токена", async () => {
        localStorage.setItem(ACCESS_TOKEN, "my-token")
        fetchMock.mockResolvedValueOnce(jsonResponse({}))

        await apiFetch("test")

        const headers = fetchMock.mock.calls[0][1].headers as Headers
        expect(headers.get("Authorization")).toBe("Bearer my-token")
    })

    it("не должен добавлять Authorization header без токена", async () => {
        fetchMock.mockResolvedValueOnce(jsonResponse({}))

        await apiFetch("test")

        const headers = fetchMock.mock.calls[0][1].headers as Headers
        expect(headers.get("Authorization")).toBeNull()
    })

    it("должен вернуть пустой объект при 204 статусе", async () => {
        fetchMock.mockResolvedValueOnce({
            ok: true,
            status: 204,
            json: () => Promise.resolve({}),
            headers: new Headers(),
        } as Response)

        const result = await apiFetch("test")
        expect(result).toEqual({})
    })

    it("должен бросить ApiError при неуспешном ответе", async () => {
        fetchMock.mockResolvedValueOnce(
            errorResponse(400, { message: "Некорректные данные" }),
        )

        await expect(apiFetch("test")).rejects.toEqual({
            message: "Некорректные данные",
            status: 400,
        } satisfies ApiError)
    })

    it("должен бросить ApiError с дефолтным сообщением, если тело ошибки пустое", async () => {
        fetchMock.mockResolvedValueOnce({
            ok: false,
            status: 500,
            json: () => Promise.reject(new Error("no json")),
            headers: new Headers(),
        } as unknown as Response)

        await expect(apiFetch("test")).rejects.toEqual({
            message: "Произошла ошибка при запросе",
            status: 500,
        } satisfies ApiError)
    })

    describe("refresh token flow", () => {
        it("должен обновить токены и повторить запрос при 401", async () => {
            localStorage.setItem(ACCESS_TOKEN, "expired-token")
            localStorage.setItem(REFRESH_TOKEN, "valid-refresh")

            fetchMock.mockResolvedValueOnce(errorResponse(401))
            fetchMock.mockResolvedValueOnce(
                jsonResponse({
                    access_token: "new-access",
                    refresh_token: "new-refresh",
                }),
            )

            fetchMock.mockResolvedValueOnce(jsonResponse({ data: "success" }))

            const result = await apiFetch<{ data: string }>("protected")

            expect(result).toEqual({ data: "success" })
            expect(localStorage.getItem(ACCESS_TOKEN)).toBe("new-access")
            expect(localStorage.getItem(REFRESH_TOKEN)).toBe("new-refresh")
            expect(fetchMock).toHaveBeenCalledTimes(3)
        })

        it("должен использовать новый токен при повторном запросе после refresh", async () => {
            localStorage.setItem(ACCESS_TOKEN, "expired-token")
            localStorage.setItem(REFRESH_TOKEN, "valid-refresh")

            fetchMock.mockResolvedValueOnce(errorResponse(401))
            fetchMock.mockResolvedValueOnce(
                jsonResponse({
                    access_token: "fresh-token",
                    refresh_token: "fresh-refresh",
                }),
            )
            fetchMock.mockResolvedValueOnce(jsonResponse({ ok: true }))

            await apiFetch("protected")

            const retryHeaders = fetchMock.mock.calls[2][1].headers as Headers
            expect(retryHeaders.get("Authorization")).toBe("Bearer fresh-token")
        })

        it("должен очистить токены и бросить ошибку при неудачном refresh", async () => {
            localStorage.setItem(ACCESS_TOKEN, "expired")
            localStorage.setItem(REFRESH_TOKEN, "bad-refresh")

            fetchMock.mockResolvedValueOnce(errorResponse(401))
            fetchMock.mockResolvedValueOnce(errorResponse(401))

            await expect(apiFetch("protected")).rejects.toEqual({
                message: "Сессия истекла. Войдите снова.",
                status: 401,
            } satisfies ApiError)

            expect(localStorage.getItem(ACCESS_TOKEN)).toBeNull()
            expect(localStorage.getItem(REFRESH_TOKEN)).toBeNull()
        })

        it("не должен пытаться обновить токены, если refresh-токен отсутствует", async () => {
            localStorage.setItem(ACCESS_TOKEN, "expired")

            fetchMock.mockResolvedValueOnce(
                errorResponse(401, { message: "Unauthorized" }),
            )

            await expect(apiFetch("protected")).rejects.toEqual({
                message: "Unauthorized",
                status: 401,
            } satisfies ApiError)

            expect(fetchMock).toHaveBeenCalledTimes(1)
        })

        it("должен бросить ошибку, если повторный запрос после refresh тоже неуспешен", async () => {
            localStorage.setItem(ACCESS_TOKEN, "expired")
            localStorage.setItem(REFRESH_TOKEN, "valid-refresh")

            fetchMock.mockResolvedValueOnce(errorResponse(401))
            fetchMock.mockResolvedValueOnce(
                jsonResponse({
                    access_token: "new-access",
                    refresh_token: "new-refresh",
                }),
            )
            fetchMock.mockResolvedValueOnce(
                errorResponse(403, { message: "Доступ запрещён" }),
            )

            await expect(apiFetch("protected")).rejects.toEqual({
                message: "Доступ запрещён",
                status: 403,
            } satisfies ApiError)
        })

        it("должен очистить токены при сетевой ошибке во время refresh", async () => {
            localStorage.setItem(ACCESS_TOKEN, "expired")
            localStorage.setItem(REFRESH_TOKEN, "valid-refresh")

            fetchMock.mockResolvedValueOnce(errorResponse(401))
            fetchMock.mockRejectedValueOnce(new Error("Network error"))

            await expect(apiFetch("protected")).rejects.toEqual({
                message: "Сессия истекла. Войдите снова.",
                status: 401,
            } satisfies ApiError)

            expect(localStorage.getItem(ACCESS_TOKEN)).toBeNull()
            expect(localStorage.getItem(REFRESH_TOKEN)).toBeNull()
        })
    })
})

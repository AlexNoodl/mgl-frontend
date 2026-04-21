import { describe, it, expect } from "vitest"
import { userApi } from "./user-api"

const fetchMock = vi.fn()
vi.stubGlobal("fetch", fetchMock)

describe("userApi", () => {
    beforeEach(() => {
        fetchMock.mockReset()
    })

    describe("getUserByToken", () => {
        it("вызывает GET /user", async () => {
            fetchMock.mockResolvedValueOnce({
                json: () => Promise.resolve({ username: "alex" }),
            })

            const result = await userApi.getUserByToken("some-token")

            expect(fetchMock).toHaveBeenCalledWith("/user", { method: "GET" })
            expect(result).toEqual({ username: "alex" })
        })
    })

    describe("getByLogin", () => {
        it("вызывает GET /user/:login", async () => {
            fetchMock.mockResolvedValueOnce({
                json: () => Promise.resolve({ username: "player1" }),
            })

            const result = await userApi.getByLogin("player1")

            expect(fetchMock).toHaveBeenCalledWith("/user/player1", { method: "GET" })
            expect(result).toEqual({ username: "player1" })
        })
    })
})


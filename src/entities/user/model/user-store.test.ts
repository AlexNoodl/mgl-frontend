import { describe, it, expect, beforeEach } from "vitest"
import { useUserStore } from "./user-store"

describe("useUserStore", () => {
    beforeEach(() => {
        useUserStore.setState({ username: "", email: "", token: "" })
    })

    it("имеет корректное начальное состояние", () => {
        const state = useUserStore.getState()
        expect(state.username).toBe("")
        expect(state.email).toBe("")
        expect(state.token).toBe("")
    })

    it("setUser обновляет все поля пользователя", () => {
        useUserStore.getState().setUser({
            username: "alex",
            email: "alex@example.com",
            token: "token-123",
        })

        const state = useUserStore.getState()
        expect(state.username).toBe("alex")
        expect(state.email).toBe("alex@example.com")
        expect(state.token).toBe("token-123")
    })

    it("setUser перезаписывает предыдущие данные пользователя", () => {
        useUserStore.getState().setUser({
            username: "first",
            email: "first@example.com",
            token: "old-token",
        })
        useUserStore.getState().setUser({
            username: "second",
            email: "second@example.com",
            token: "new-token",
        })

        const state = useUserStore.getState()
        expect(state.username).toBe("second")
        expect(state.email).toBe("second@example.com")
        expect(state.token).toBe("new-token")
    })
})


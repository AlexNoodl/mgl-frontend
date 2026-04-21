import React from "react"
import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import { Header } from "./header"

vi.mock("@/features/auth", () => ({
    useAuthStore: (selector: (s: { isUserAuthorized: boolean }) => boolean) =>
        selector({ isUserAuthorized: false }),
}))

vi.mock("@/entities/user", () => ({
    useUserStore: (selector: (s: any) => any) => selector({ user: null }),
}))

vi.mock("@/features/search", () => ({
    Search: () => React.createElement("div", { "data-testid": "search" }),
}))

vi.mock("./components", () => ({
    Login: () => React.createElement("div", { "data-testid": "login" }),
    Logo: () => React.createElement("div", { "data-testid": "logo" }),
    TabBar: () => React.createElement("div", { "data-testid": "tab-bar" }),
}))

describe("Header", () => {
    it("рендерится без ошибок", () => {
        const { container } = render(<Header />)
        expect(container).toBeInTheDocument()
    })

    it("показывает Logo", () => {
        render(<Header />)
        expect(screen.getByTestId("logo")).toBeInTheDocument()
    })

    it("показывает Search", () => {
        render(<Header />)
        expect(screen.getByTestId("search")).toBeInTheDocument()
    })

    it("показывает Login когда пользователь не авторизован", () => {
        render(<Header />)
        expect(screen.getByTestId("login")).toBeInTheDocument()
        expect(screen.queryByTestId("tab-bar")).not.toBeInTheDocument()
    })
})


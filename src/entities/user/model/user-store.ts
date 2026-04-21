import { create } from "zustand"
import type { User } from "@/entities/user"

type UserState = User & {
    setUser: (user: User) => void
}

const initialState = {
    username: "",
    email: "",
    token: "",
}

export const useUserStore = create<UserState>((set) => ({
    ...initialState,

    setUser: (user: User) =>
        set({ username: user.username, email: user.email, token: user.token }),
}))

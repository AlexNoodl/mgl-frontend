import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

type AuthStoreType = {
    isLogin: boolean
    registrationEmail: string
    isUserAuthorized: boolean

    setIsLogin: (isLogin: boolean) => void
    setRegistrationEmail: (email: string) => void
    setIsUserAuthorized: (isAuthorized: boolean) => void
}

const initialState = {
    isLogin: true,
    registrationEmail: "",
    isUserAuthorized: false,
}

export const useAuthStore = create<AuthStoreType>()(
    persist(
        (set) => ({
            ...initialState,
            setIsLogin: (isLogin) => set({ isLogin }),
            setRegistrationEmail: (email) => set({ registrationEmail: email }),
            setIsUserAuthorized: (isAuthorized) =>
                set({ isUserAuthorized: isAuthorized }),
        }),
        {
            name: "auth-store",
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({
                registrationEmail: state.registrationEmail,
            }),
        },
    ),
)

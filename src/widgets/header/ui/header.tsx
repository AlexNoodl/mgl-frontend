"use client"

import { Login, Logo, TabBar } from "@/widgets/header/ui/components"
import { Search } from "@/features/search"
import { useAuthStore } from "@/features/auth"
import { useUserStore } from "@/entities/user"

export function Header() {
    const isAuth = useAuthStore((state) => state.isUserAuthorized)
    const favoritesCount = 32
    const libraryCount = 185

    return (
        <header className="flex max-h-23 items-center py-5 px-16">
            <Logo />

            <Search />

            <div className="ml-auto">
                {isAuth ? (
                    <TabBar
                        favoritesCount={favoritesCount}
                        libraryCount={libraryCount}
                    />
                ) : (
                    <Login />
                )}
            </div>
        </header>
    )
}

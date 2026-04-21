export const userApi = {
    getUserByToken: async (token: string) => {
        const res = await fetch("/user", {
            method: "GET",
        })

        return res.json()
    },
    getByLogin: async (login: string) => {
        const res = await fetch(`/user/${login}`, {
            method: "GET",
        })

        return res.json()
    },
}

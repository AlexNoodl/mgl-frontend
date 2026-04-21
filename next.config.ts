import type { NextConfig } from "next"
import createNextIntlPlugin from "next-intl/plugin"

const nextConfig: NextConfig = {
    output: "standalone",
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "images.igdb.com",
                port: "",
                pathname: "/igdb/image/upload/**",
            },
        ],
    },
}

const withNextIntl = createNextIntlPlugin({
    experimental: {
        createMessagesDeclaration: ["./messages/ru.json"],
    },
})

export default withNextIntl(nextConfig)

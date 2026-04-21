import { VerifyEmailClient } from "@/features/auth"

export default async function VerifyEmail({
    searchParams,
}: {
    searchParams: Promise<{ token?: string }>
}) {
    const params = await searchParams

    return <VerifyEmailClient token={params.token} />
}

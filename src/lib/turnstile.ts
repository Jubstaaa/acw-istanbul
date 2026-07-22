const VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'

// No secret configured (local dev, CI build) means the challenge is skipped;
// production sets TURNSTILE_SECRET so every protected endpoint verifies.
export function turnstileEnabled(): boolean {
    return Boolean(process.env.TURNSTILE_SECRET)
}

export async function verifyTurnstile(
    token: string | undefined,
    remoteip: string
): Promise<boolean> {
    if (!turnstileEnabled()) return true
    if (!token) return false

    try {
        const res = await fetch(VERIFY_URL, {
            body: new URLSearchParams({
                remoteip,
                response: token,
                secret: process.env.TURNSTILE_SECRET as string,
            }),
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            method: 'POST',
            signal: AbortSignal.timeout(8000),
        })
        const result = (await res.json()) as { success?: boolean }
        return result.success === true
    } catch {
        return false
    }
}

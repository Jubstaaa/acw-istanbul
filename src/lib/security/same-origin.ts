function originOf(url: string | undefined): string | null {
    if (!url) return null
    try {
        return new URL(url).origin
    } catch {
        return null
    }
}

// Browsers always send Origin on a fetch POST, so a missing or foreign Origin
// means another site or a bare script. Origin is forgeable outside a browser,
// which is why every caller also rate-limits.
export function sameOrigin(req: Request): boolean {
    const origin = req.headers.get('origin')
    if (!origin) return false

    const allowed = [originOf(process.env.NEXT_PUBLIC_SITE_URL)]
    if (process.env.NODE_ENV === 'development') {
        allowed.push('http://localhost:3000')
    }
    return allowed.includes(origin)
}

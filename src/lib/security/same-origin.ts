export function sameOrigin(req: Request): boolean {
    const origin = req.headers.get('origin')
    if (!origin) return false

    const allowed = [originOf(process.env.NEXT_PUBLIC_SITE_URL)]
    if (process.env.NODE_ENV === 'development') {
        allowed.push('http://localhost:3000')
    }
    return allowed.includes(origin)
}

function originOf(url: string | undefined): null | string {
    if (!url) return null
    try {
        return new URL(url).origin
    } catch {
        return null
    }
}

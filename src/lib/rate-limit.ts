interface Bucket {
    count: number
    reset: number
}

const store = new Map<string, Bucket>()

export function clientIp(req: Request): string {
    // Only Caddy can reach the app (it is published on 127.0.0.1 alone) and it
    // overwrites both headers with the real socket IP, so these cannot be
    // forged by the visitor. Never trust CF-Connecting-IP here — no Cloudflare
    // proxy sits in front, so it would be pure attacker-controlled input.
    const real = req.headers.get('x-real-ip')
    if (real) return real.trim()
    const fwd = req.headers.get('x-forwarded-for')
    if (fwd) return fwd.split(',')[0].trim()
    return 'unknown'
}

export interface RateResult {
    ok: boolean
    retryAfter: number
}

export function rateLimit(
    req: Request,
    name: string,
    max: number,
    windowSec: number
): RateResult {
    const now = Date.now()

    if (store.size > 5000) {
        for (const [k, v] of store) if (now > v.reset) store.delete(k)
    }

    const key = `${name}:${clientIp(req)}`
    const bucket = store.get(key)

    if (!bucket || now > bucket.reset) {
        store.set(key, { count: 1, reset: now + windowSec * 1000 })
        return { ok: true, retryAfter: 0 }
    }

    if (bucket.count >= max) {
        return { ok: false, retryAfter: Math.ceil((bucket.reset - now) / 1000) }
    }

    bucket.count += 1
    return { ok: true, retryAfter: 0 }
}

// Hard ceiling on paid inference calls per day across all visitors, so a
// scripted abuser (who can forge Origin but not exceed this) cannot run up the
// bill. Resets on UTC date change and on container restart.
const daily = new Map<string, { count: number; day: string }>()

export function withinDailyQuota(name: string, max: number): boolean {
    const day = new Date().toISOString().slice(0, 10)
    const entry = daily.get(name)

    if (!entry || entry.day !== day) {
        daily.set(name, { count: 1, day })
        return true
    }

    if (entry.count >= max) return false

    entry.count += 1
    return true
}

export function tooMany(retryAfter: number): Response {
    return new Response(JSON.stringify({ error: 'rate_limited' }), {
        headers: {
            'Content-Type': 'application/json',
            'Retry-After': String(retryAfter),
        },
        status: 429,
    })
}

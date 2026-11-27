import { NextResponse } from 'next/server'

import { CHAT_COOKIE, mintChatSession } from '@/lib/security/chat-session'
import { clientIp } from '@/lib/security/client-ip'
import { consume, createLimiter, tooMany } from '@/lib/security/rate-limit'
import { readJson } from '@/lib/security/read-json'
import { sameOrigin } from '@/lib/security/same-origin'
import { verifyTurnstile } from '@/lib/security/turnstile'

const perIp = createLimiter({ duration: 60, points: 10 })

export async function POST(req: Request) {
    if (!sameOrigin(req)) {
        return NextResponse.json({ ok: false }, { status: 403 })
    }

    const ip = clientIp(req)
    const limit = await consume(perIp, ip ?? 'unknown')
    if (!limit.ok) return tooMany(limit.retryAfter)

    const read = await readJson(req, 4096)
    if (!read.ok) return read.response
    const token = (read.body as null | { token?: unknown })?.token

    if (
        !(await verifyTurnstile(
            typeof token === 'string' ? token : undefined,
            ip
        ))
    ) {
        return NextResponse.json({ ok: false }, { status: 403 })
    }

    const session = await mintChatSession()
    const res = NextResponse.json({ ok: true })
    res.cookies.set(CHAT_COOKIE, session.value, {
        httpOnly: true,
        maxAge: session.maxAge,
        path: '/',
        sameSite: 'strict',
        secure: true,
    })
    return res
}

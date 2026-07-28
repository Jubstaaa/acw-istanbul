import { NextResponse } from 'next/server'

import {
    CHAT_COOKIE,
    clientIp,
    mintChatSession,
    verifyTurnstile,
} from '@/lib/turnstile'

export async function POST(req: Request) {
    const { token }: { token?: string } = await req.json().catch(() => ({}))

    if (!(await verifyTurnstile(token, clientIp(req)))) {
        return NextResponse.json({ ok: false }, { status: 403 })
    }

    const session = mintChatSession()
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

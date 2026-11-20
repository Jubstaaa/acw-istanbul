import { type NextRequest, NextResponse } from 'next/server'

import { convertToModelMessages, generateText } from 'ai'

import { chatAvailable, resolveChatModel } from '@/lib/chat/ai-model'
import { injectionRefusal, isInjectionAttempt } from '@/lib/chat/chat-guard'
import { chatReply } from '@/lib/chat/chat-reply'
import { suggestFollowUps } from '@/lib/chat/chat-suggestions'
import { buildChatSystemPrompt } from '@/lib/chat/chatbot-knowledge'
import {
    retrieveRelevantPosts,
    warmDocVectors,
} from '@/lib/chat/semantic-search'
import { CHAT_COOKIE, chatSessionValid } from '@/lib/security/chat-session'
import { clientIp } from '@/lib/security/client-ip'
import { consume, createLimiter, tooMany } from '@/lib/security/rate-limit'
import { readJson } from '@/lib/security/read-json'
import { sameOrigin } from '@/lib/security/same-origin'
import { verifyTurnstile } from '@/lib/security/turnstile'

import { parseChatRequest } from './chat-request'

export const maxDuration = 30

// Room for a full 24-turn history of capped answers.
const MAX_BODY_BYTES = 256 * 1024
const DAY = 24 * 60 * 60

const perIpBurst = createLimiter({ duration: 60, points: 12 })
// One visitor alone must not be able to use up the shared daily budget.
const perIpDaily = createLimiter({ duration: DAY, points: 100 })
// Hard ceiling on paid inference calls across all visitors, so a scripted
// abuser rotating addresses still cannot run up the bill.
const globalDaily = createLimiter({ duration: DAY, points: 500 })

// Embedding every post takes several seconds, so instrumentation calls this
// in-container at boot to keep the first visitor after a deploy from paying
// for it. Caddy sets X-Real-IP on every proxied request, so its presence means
// the call came from the internet, which gets nothing to retry against.
export async function GET(req: NextRequest) {
    if (req.headers.has('x-real-ip')) {
        return new Response(null, { status: 404 })
    }
    if (chatAvailable()) await warmDocVectors()
    return new Response(null, { status: 204 })
}

export async function POST(req: NextRequest) {
    if (!chatAvailable()) {
        return NextResponse.json({ error: 'chat_unavailable' }, { status: 503 })
    }

    if (!sameOrigin(req)) {
        return NextResponse.json({ error: 'forbidden' }, { status: 403 })
    }

    const ip = clientIp(req) ?? 'unknown'
    for (const limiter of [perIpBurst, perIpDaily]) {
        const limit = await consume(limiter, ip)
        if (!limit.ok) return tooMany(limit.retryAfter)
    }

    const read = await readJson(req, MAX_BODY_BYTES)
    if (!read.ok) return read.response

    const parsed = parseChatRequest(read.body)
    if (!parsed.success) {
        return NextResponse.json({ error: 'invalid_request' }, { status: 400 })
    }
    const { locale, messages, question } = parsed.data

    const turnstileToken = (read.body as { turnstileToken?: unknown })
        .turnstileToken
    if (
        !(await chatSessionValid(req.cookies.get(CHAT_COOKIE)?.value)) &&
        !(await verifyTurnstile(
            typeof turnstileToken === 'string' ? turnstileToken : undefined,
            clientIp(req)
        ))
    ) {
        return NextResponse.json({ error: 'forbidden' }, { status: 403 })
    }

    if (isInjectionAttempt(question)) {
        return injectionRefusal(locale)
    }

    if (!(await consume(globalDaily, 'all')).ok) {
        return NextResponse.json({ error: 'chat_unavailable' }, { status: 503 })
    }

    try {
        const relevant = await retrieveRelevantPosts(question, 3)

        const { text } = await generateText({
            maxOutputTokens: 1500,
            messages: await convertToModelMessages(messages),
            model: resolveChatModel(),
            system: await buildChatSystemPrompt(relevant),
        })

        const suggestions = await suggestFollowUps({
            answer: text,
            locale,
            question,
        })

        return chatReply(text, { suggestions })
    } catch (error) {
        // The widget shows its own retry message for any failed reply; the
        // cause stays in the server log.
        console.error('[chat] reply failed', error)
        return NextResponse.json({ error: 'chat_failed' }, { status: 502 })
    }
}

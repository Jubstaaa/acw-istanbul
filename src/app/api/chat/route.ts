import { convertToModelMessages, generateText } from 'ai'
import { type NextRequest, NextResponse } from 'next/server'

import { chatAvailable, resolveChatModel } from '@/lib/chat/ai-model'
import {
    dropFlaggedTurns,
    injectionRefusal,
    isInjectionAttempt,
} from '@/lib/chat/chat-guard'
import { chatReply } from '@/lib/chat/chat-reply'
import { suggestFollowUps } from '@/lib/chat/chat-suggestions'
import { buildChatSystemPrompt } from '@/lib/chat/chatbot-knowledge'
import {
    retrieveRelevantPosts,
    warmDocVectors,
} from '@/lib/chat/semantic-search'
import { CHAT_COOKIE, chatSessionValid } from '@/lib/security/chat-session'
import { forbidden, guardRequest } from '@/lib/security/guard'
import { consume, createLimiter } from '@/lib/security/rate-limit'
import { readJson } from '@/lib/security/read-json'
import { verifyTurnstile } from '@/lib/security/turnstile'

import { parseChatRequest } from './chat-request'

export const maxDuration = 30

const MAX_BODY_BYTES = 256 * 1024
const ANSWER_TIMEOUT_MS = 20_000
const DAY = 24 * 60 * 60

const perIpBurst = createLimiter({ duration: 60, points: 12 })

const perIpDaily = createLimiter({ duration: DAY, points: 100 })

const globalDaily = createLimiter({ duration: DAY, points: 500 })

export async function GET(req: NextRequest) {
    if (req.headers.has('cf-connecting-ip')) {
        return new Response(null, { status: 404 })
    }
    if (chatAvailable()) await warmDocVectors()
    return new Response(null, { status: 204 })
}

export async function POST(req: NextRequest) {
    if (!chatAvailable()) {
        return NextResponse.json({ error: 'chat_unavailable' }, { status: 503 })
    }

    const guard = await guardRequest(req, {
        forbiddenBody: { error: 'forbidden' },
        limiters: [perIpBurst, perIpDaily],
    })
    if (!guard.ok) return guard.response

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
            guard.ip
        ))
    ) {
        return forbidden({ error: 'forbidden' })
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
            abortSignal: AbortSignal.timeout(ANSWER_TIMEOUT_MS),
            instructions: await buildChatSystemPrompt(relevant),
            maxOutputTokens: 1500,
            maxRetries: 1,
            messages: await convertToModelMessages(dropFlaggedTurns(messages)),
            model: resolveChatModel(),
        })

        const suggestions = await suggestFollowUps({
            answer: text,
            locale,
            question,
        })

        return chatReply(text, { suggestions })
    } catch (error) {
        console.error('[chat] reply failed', error)
        return NextResponse.json({ error: 'chat_failed' }, { status: 502 })
    }
}

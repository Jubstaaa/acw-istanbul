import { NextResponse } from 'next/server'

import { convertToModelMessages, generateText, type UIMessage } from 'ai'

import { chatAvailable, resolveChatModel } from '@/lib/ai-model'
import {
    injectionRefusal,
    isInjectionAttempt,
    sameOrigin,
} from '@/lib/chat-guard'
import { chatReply } from '@/lib/chat-reply'
import { suggestFollowUps } from '@/lib/chat-suggestions'
import { buildChatSystemPrompt } from '@/lib/chatbot-knowledge'
import {
    clientIp,
    rateLimit,
    tooMany,
    withinDailyQuota,
} from '@/lib/rate-limit'
import { retrieveRelevantPosts, warmDocVectors } from '@/lib/semantic-search'
import { CHAT_COOKIE, chatSessionValid, verifyTurnstile } from '@/lib/turnstile'

export const maxDuration = 30

const MAX_MESSAGES = 24
const MAX_INPUT_CHARS = 2000
const DAILY_MAX = 500

function lastUserText(messages: UIMessage[]): string {
    for (let i = messages.length - 1; i >= 0; i--) {
        const m = messages[i]
        if (m.role !== 'user') continue
        return m.parts
            .filter(p => p.type === 'text')
            .map(p => (p as { text: string }).text)
            .join(' ')
    }
    return ''
}

// Embedding every post takes several seconds, so instrumentation calls this
// at boot to keep the first visitor after a deploy from paying for it.
export async function GET() {
    if (chatAvailable()) await warmDocVectors()
    return new Response(null, { status: 204 })
}

export async function POST(req: Request) {
    if (!chatAvailable()) {
        return NextResponse.json({ error: 'chat_unavailable' }, { status: 503 })
    }

    if (!sameOrigin(req)) {
        return NextResponse.json({ error: 'forbidden' }, { status: 403 })
    }

    const limit = rateLimit(req, 'chat', 12, 60)
    if (!limit.ok) return tooMany(limit.retryAfter)

    if (!withinDailyQuota('chat', DAILY_MAX)) {
        return NextResponse.json({ error: 'chat_unavailable' }, { status: 503 })
    }

    const {
        locale,
        messages,
        turnstileToken,
    }: { locale?: string; messages: UIMessage[]; turnstileToken?: string } =
        await req.json()

    const cookie = req.headers
        .get('cookie')
        ?.split(';')
        .map(c => c.trim())
        .find(c => c.startsWith(`${CHAT_COOKIE}=`))
        ?.split('=')[1]

    if (
        !chatSessionValid(cookie) &&
        !(await verifyTurnstile(turnstileToken, clientIp(req)))
    ) {
        return NextResponse.json({ error: 'forbidden' }, { status: 403 })
    }

    if (!Array.isArray(messages) || messages.length > MAX_MESSAGES) {
        return NextResponse.json(
            { error: 'too_many_messages' },
            { status: 400 }
        )
    }

    const question = lastUserText(messages)
    if (question.length > MAX_INPUT_CHARS) {
        return NextResponse.json({ error: 'input_too_long' }, { status: 400 })
    }

    if (isInjectionAttempt(question)) {
        return injectionRefusal(question)
    }

    const relevant = await retrieveRelevantPosts(question, 3)

    const { text } = await generateText({
        maxOutputTokens: 1500,
        messages: await convertToModelMessages(messages),
        model: resolveChatModel(),
        system: await buildChatSystemPrompt(relevant),
    })

    const suggestions = await suggestFollowUps({
        answer: text,
        locale: locale ?? 'tr',
        question,
    })

    return chatReply(text, { suggestions })
}

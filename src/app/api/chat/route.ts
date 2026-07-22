import { NextResponse } from 'next/server'

import {
    convertToModelMessages,
    createUIMessageStreamResponse,
    streamText,
    toUIMessageStream,
    type UIMessage,
} from 'ai'

import { chatAvailable, resolveChatModel } from '@/lib/ai-model'
import { injectionRefusal, isInjectionAttempt } from '@/lib/chat-guard'
import { buildChatSystemPrompt } from '@/lib/chatbot-knowledge'
import {
    clientIp,
    rateLimit,
    tooMany,
    withinDailyQuota,
} from '@/lib/rate-limit'
import { retrieveRelevantPosts } from '@/lib/semantic-search'
import { CHAT_COOKIE, chatSessionValid, verifyTurnstile } from '@/lib/turnstile'

export const maxDuration = 30

const MAX_MESSAGES = 24
const MAX_INPUT_CHARS = 2000
const DAILY_MAX = 500

// The widget is the only legitimate caller and browsers always send Origin on a
// fetch POST, so anything else (another site embedding the endpoint, or a bare
// script) is rejected before it can spend inference budget.
function sameOrigin(req: Request): boolean {
    const origin = req.headers.get('origin')
    if (!origin) return false
    const allowed = [process.env.NEXT_PUBLIC_SITE_URL, 'http://localhost:3000']
        .filter(Boolean)
        .map(url => {
            try {
                return new URL(url as string).origin
            } catch {
                return ''
            }
        })
    return allowed.includes(origin)
}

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
        messages,
        turnstileToken,
    }: { messages: UIMessage[]; turnstileToken?: string } = await req.json()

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

    const result = streamText({
        maxOutputTokens: 1500,
        messages: await convertToModelMessages(messages),
        model: resolveChatModel(),
        system: await buildChatSystemPrompt(relevant),
    })

    return createUIMessageStreamResponse({
        stream: toUIMessageStream({ stream: result.stream }),
    })
}

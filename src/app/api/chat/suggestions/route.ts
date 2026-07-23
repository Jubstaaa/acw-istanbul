import { NextResponse } from 'next/server'

import { generateText } from 'ai'

import { chatAvailable, resolveChatModel } from '@/lib/ai-model'
import { sameOrigin } from '@/lib/chat-guard'
import { rateLimit, tooMany, withinDailyQuota } from '@/lib/rate-limit'
import {
    CHAT_COOKIE,
    chatSessionValid,
    turnstileEnabled,
} from '@/lib/turnstile'

export const maxDuration = 15

const MAX_CHARS = 4000
const MAX_CHIP_CHARS = 60
const DAILY_MAX = 500

const PROMPT = {
    en: 'Write 3 short follow-up questions the visitor is most likely to ask next, in English.',
    tr: 'Ziyaretçinin sırada sorması en olası 3 kısa takip sorusunu Türkçe yaz.',
}

// The model is chatty by nature, so anything that is not a plain question line
// (numbering, bullets, quotes, a stray preamble) is stripped rather than trusted.
function parseSuggestions(raw: string): string[] {
    return raw
        .split('\n')
        .map(line =>
            line
                .replace(/^\s*(?:[-*•]|\d+[.)])\s*/, '')
                .replace(/^["'“”]+|["'“”]+$/g, '')
                .trim()
        )
        .filter(line => line.length > 0 && line.length <= MAX_CHIP_CHARS)
        .filter(line => !line.includes('](') && !line.includes('http'))
        .slice(0, 3)
}

export async function POST(req: Request) {
    if (!chatAvailable()) {
        return NextResponse.json({ suggestions: [] })
    }

    if (!sameOrigin(req)) {
        return NextResponse.json({ error: 'forbidden' }, { status: 403 })
    }

    const limit = rateLimit(req, 'chat-suggestions', 12, 60)
    if (!limit.ok) return tooMany(limit.retryAfter)

    if (!withinDailyQuota('chat-suggestions', DAILY_MAX)) {
        return NextResponse.json({ suggestions: [] })
    }

    // No Turnstile token path here: suggestions only ever follow a reply, so the
    // session cookie has already been minted. Mirrors the chat endpoint in
    // staying open when no secret is configured (local dev, CI).
    const cookie = req.headers
        .get('cookie')
        ?.split(';')
        .map(c => c.trim())
        .find(c => c.startsWith(`${CHAT_COOKIE}=`))
        ?.split('=')[1]

    if (turnstileEnabled() && !chatSessionValid(cookie)) {
        return NextResponse.json({ error: 'forbidden' }, { status: 403 })
    }

    const {
        answer,
        locale,
        question,
    }: { answer?: string; locale?: string; question?: string } =
        await req.json()

    if (!answer || typeof answer !== 'string') {
        return NextResponse.json({ suggestions: [] })
    }

    const lang = locale === 'en' ? 'en' : 'tr'

    try {
        const { text } = await generateText({
            maxOutputTokens: 150,
            model: resolveChatModel(),
            prompt: [
                `Question: ${(question ?? '').slice(0, MAX_CHARS)}`,
                `Answer: ${answer.slice(0, MAX_CHARS)}`,
            ].join('\n\n'),
            system: [
                'You suggest follow-up questions for a visitor chatting with the ACW İstanbul advertising agency assistant.',
                PROMPT[lang],
                'Each question must be answerable by the agency (services, prices, process, references, team, contact, blog).',
                'Output only the questions, one per line, no numbering, no quotes, max 8 words each.',
                'Never repeat the question that was just asked.',
            ].join(' '),
            temperature: 0.8,
        })

        return NextResponse.json({ suggestions: parseSuggestions(text) })
    } catch {
        return NextResponse.json({ suggestions: [] })
    }
}

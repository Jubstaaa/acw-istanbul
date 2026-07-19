import { NextResponse } from 'next/server'

import {
    convertToModelMessages,
    createUIMessageStreamResponse,
    streamText,
    toUIMessageStream,
    type UIMessage,
} from 'ai'

import { chatAvailable, resolveChatModel } from '@/lib/ai-model'
import { searchPosts } from '@/lib/blog'
import { buildChatSystemPrompt } from '@/lib/chatbot-knowledge'
import { rateLimit, tooMany } from '@/lib/rate-limit'

export const maxDuration = 30

const MAX_MESSAGES = 24
const MAX_INPUT_CHARS = 2000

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

    const limit = rateLimit(req, 'chat', 30, 60)
    if (!limit.ok) return tooMany(limit.retryAfter)

    const { messages }: { messages: UIMessage[] } = await req.json()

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

    // Retrieve blog posts relevant to the question and inject their full text.
    const relevant = await searchPosts(question, 3)

    const result = streamText({
        maxOutputTokens: 1500,
        messages: await convertToModelMessages(messages),
        model: await resolveChatModel(),
        // Gemini 2.5 "thinking" tokens were eating the whole budget and truncating
        // replies — disable thinking so the full budget goes to the answer.
        providerOptions: {
            google: { thinkingConfig: { thinkingBudget: 0 } },
        },
        system: await buildChatSystemPrompt(relevant),
    })

    return createUIMessageStreamResponse({
        stream: toUIMessageStream({ stream: result.stream }),
    })
}

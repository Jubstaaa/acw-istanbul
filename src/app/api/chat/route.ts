import {
    convertToModelMessages,
    createUIMessageStreamResponse,
    streamText,
    toUIMessageStream,
    type UIMessage,
} from 'ai'
import { NextResponse } from 'next/server'
import { chatAvailable, resolveChatModel } from '@/lib/ai-model'
import { buildChatSystemPrompt } from '@/lib/chatbot-knowledge'
import { searchPosts } from '@/lib/blog'

export const maxDuration = 30

function lastUserText(messages: UIMessage[]): string {
    for (let i = messages.length - 1; i >= 0; i--) {
        const m = messages[i]
        if (m.role !== 'user') continue
        return m.parts
            .filter((p) => p.type === 'text')
            .map((p) => (p as { text: string }).text)
            .join(' ')
    }
    return ''
}

export async function POST(req: Request) {
    if (!chatAvailable()) {
        return NextResponse.json({ error: 'chat_unavailable' }, { status: 503 })
    }

    const { messages }: { messages: UIMessage[] } = await req.json()

    // Retrieve blog posts relevant to the question and inject their full text.
    const relevant = searchPosts(lastUserText(messages), 3)

    const result = streamText({
        model: await resolveChatModel(),
        system: buildChatSystemPrompt(relevant),
        messages: await convertToModelMessages(messages),
    })

    return createUIMessageStreamResponse({
        stream: toUIMessageStream({ stream: result.stream }),
    })
}

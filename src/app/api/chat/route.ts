import {
    convertToModelMessages,
    createUIMessageStreamResponse,
    streamText,
    toUIMessageStream,
    type UIMessage,
} from 'ai'
import { NextResponse } from 'next/server'
import { chatAvailable, chatModel } from '@/lib/ai-model'
import { chatSystemPrompt } from '@/lib/chatbot-knowledge'

export const maxDuration = 30

export async function POST(req: Request) {
    if (!chatAvailable()) {
        return NextResponse.json({ error: 'chat_unavailable' }, { status: 503 })
    }

    const { messages }: { messages: UIMessage[] } = await req.json()

    const result = streamText({
        model: chatModel(),
        system: chatSystemPrompt,
        messages: await convertToModelMessages(messages),
    })

    return createUIMessageStreamResponse({
        stream: toUIMessageStream({ stream: result.stream }),
    })
}

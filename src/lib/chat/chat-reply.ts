import { createUIMessageStream, createUIMessageStreamResponse } from 'ai'

import type { ChatUIMessage } from './chat.types'

export function chatReply(
    text: string,
    options: { id?: string; suggestions?: string[] } = {}
): Response {
    const { id = 'reply', suggestions } = options

    const stream = createUIMessageStream<ChatUIMessage>({
        execute: ({ writer }) => {
            writer.write({ id, type: 'text-start' })
            writer.write({ delta: text, id, type: 'text-delta' })
            writer.write({ id, type: 'text-end' })

            if (suggestions?.length) {
                writer.write({
                    data: { items: suggestions },
                    type: 'data-suggestions',
                })
            }
        },
    })

    return createUIMessageStreamResponse({ stream })
}

import { createUIMessageStream, createUIMessageStreamResponse } from 'ai'

import type { ChatUIMessage } from './chat.types'

// Nothing is sent until the whole reply — answer plus its follow-up chips — is
// ready, then it all goes out in one flush: the widget keeps speaking the UI
// message stream protocol, but the visitor sees a finished message appear at
// once instead of tokens trickling in and chips popping in a beat later.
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

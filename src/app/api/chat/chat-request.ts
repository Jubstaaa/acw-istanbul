import type { UIMessage } from 'ai'
import { z } from 'zod'

import { routing } from '@/i18n/routing'

const MAX_MESSAGES = 24
const MAX_QUESTION_CHARS = 2000
// Replies are capped at 1,500 output tokens; this leaves headroom without
// letting a client pad the history it sends back.
const MAX_ANSWER_CHARS = 8000

const textPart = (max: number) =>
    z.object({ text: z.string().max(max), type: z.literal('text') })

// The suggestion chips the server streams back come along with the history;
// they are accepted here and dropped before the model sees anything.
const suggestionsPart = z.object({
    data: z.object({ items: z.array(z.string().max(200)).max(6) }),
    type: z.literal('data-suggestions'),
})

const userMessage = z.object({
    id: z.string().max(100),
    parts: z.array(textPart(MAX_QUESTION_CHARS)).min(1).max(4),
    role: z.literal('user'),
})

const assistantMessage = z.object({
    id: z.string().max(100),
    parts: z
        .array(z.union([textPart(MAX_ANSWER_CHARS), suggestionsPart]))
        .max(4),
    role: z.literal('assistant'),
})

const chatRequestSchema = z.object({
    locale: z.enum(routing.locales).default(routing.defaultLocale),
    messages: z
        .array(z.discriminatedUnion('role', [userMessage, assistantMessage]))
        .min(1)
        .max(MAX_MESSAGES),
})

const toModelInput = chatRequestSchema
    .transform(({ locale, messages }) => {
        const last = messages.at(-1)
        return {
            locale,
            messages: messages.map((m): UIMessage => ({
                id: m.id,
                parts: m.parts.flatMap(p =>
                    p.type === 'text'
                        ? [{ text: p.text, type: 'text' as const }]
                        : []
                ),
                role: m.role,
            })),
            question:
                last?.role === 'user'
                    ? last.parts
                          .map(p => p.text)
                          .join(' ')
                          .trim()
                    : '',
        }
    })
    .refine(data => data.question.length > 0, {
        message: 'The conversation must end with a non-empty user message',
    })

export type ChatRequest = z.output<typeof toModelInput>

export function parseChatRequest(body: unknown) {
    return toModelInput.safeParse(body)
}

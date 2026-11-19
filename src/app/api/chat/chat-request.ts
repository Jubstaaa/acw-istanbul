import type { UIMessage } from 'ai'
import { z } from 'zod'

import { routing } from '@/i18n/routing'

// The widget resends the whole history with every question, so old turns are
// trimmed rather than rejected: rejecting would break the conversation for
// good once it grew past a cap. Only the new question is held to its limit.
const MODEL_HISTORY = 24
const MAX_QUESTION_CHARS = 2000
// Replies are capped at 1,500 output tokens; this keeps them whole.
const MAX_ANSWER_CHARS = 8000
// Outer bounds on what is parsed at all; the route's body cap is tighter still.
const MAX_RAW_MESSAGES = 200
const MAX_RAW_TEXT = 20_000

const textPart = z.object({
    text: z.string().max(MAX_RAW_TEXT),
    type: z.literal('text'),
})

// The suggestion chips the server streams back come along with the history;
// they are accepted here and dropped before the model sees anything.
const suggestionsPart = z.object({
    data: z.object({ items: z.array(z.string().max(200)).max(6) }),
    type: z.literal('data-suggestions'),
})

const userMessage = z.object({
    id: z.string().max(100),
    parts: z.array(textPart).min(1).max(4),
    role: z.literal('user'),
})

const assistantMessage = z.object({
    id: z.string().max(100),
    parts: z.array(z.union([textPart, suggestionsPart])).max(4),
    role: z.literal('assistant'),
})

type ParsedMessage = z.infer<typeof userMessage | typeof assistantMessage>

const textOf = (message: ParsedMessage) =>
    message.parts.flatMap(p => (p.type === 'text' ? [p.text] : [])).join(' ')

const toModelMessage = (message: ParsedMessage): UIMessage => ({
    id: message.id,
    parts: [
        {
            text: textOf(message).slice(
                0,
                message.role === 'user' ? MAX_QUESTION_CHARS : MAX_ANSWER_CHARS
            ),
            type: 'text',
        },
    ],
    role: message.role,
})

const chatRequestSchema = z
    .object({
        locale: z.enum(routing.locales).default(routing.defaultLocale),
        messages: z
            .array(
                z.discriminatedUnion('role', [userMessage, assistantMessage])
            )
            .min(1)
            .max(MAX_RAW_MESSAGES),
    })
    .transform(({ locale, messages }) => {
        const last = messages.at(-1)
        return {
            locale,
            messages: messages.slice(-MODEL_HISTORY).map(toModelMessage),
            question: last?.role === 'user' ? textOf(last).trim() : '',
        }
    })
    .refine(
        ({ question }) =>
            question.length > 0 && question.length <= MAX_QUESTION_CHARS,
        { message: 'The conversation must end with a user question' }
    )

export type ChatRequest = z.output<typeof chatRequestSchema>

export function parseChatRequest(body: unknown) {
    return chatRequestSchema.safeParse(body)
}

import { useEffect, useRef, useState } from 'react'

import type { UIMessage } from 'ai'

interface Suggested {
    items: string[]
    messageId: string
}

// Stable identity so callers can use the result as an effect dependency.
const NONE: string[] = []

function textOf(message: UIMessage): string {
    return message.parts
        .filter(part => part.type === 'text')
        .map(part => (part as { text: string }).text)
        .join('')
}

// Asks the model what the visitor is likely to want next, once per assistant
// reply. Results stay tied to the message they were generated for, so they
// disappear on their own as soon as the conversation moves on. Failures are
// silent: the chips are a convenience, never a blocker.
export function useChatSuggestions(
    messages: UIMessage[],
    busy: boolean,
    locale: string
): string[] {
    const [suggested, setSuggested] = useState<Suggested | null>(null)
    const requestedFor = useRef<string | null>(null)

    const last = messages[messages.length - 1]
    const answered = !busy && last?.role === 'assistant' ? last : null

    useEffect(() => {
        if (!answered) return
        if (requestedFor.current === answered.id) return

        const answer = textOf(answered)
        if (!answer) return
        requestedFor.current = answered.id

        const asked = [...messages].reverse().find(m => m.role === 'user')
        let cancelled = false

        fetch('/api/chat/suggestions', {
            body: JSON.stringify({
                answer,
                locale,
                question: asked ? textOf(asked) : '',
            }),
            headers: { 'Content-Type': 'application/json' },
            method: 'POST',
        })
            .then(res => (res.ok ? res.json() : null))
            .then(data => {
                if (cancelled || !Array.isArray(data?.suggestions)) return
                setSuggested({
                    items: data.suggestions,
                    messageId: answered.id,
                })
            })
            .catch(() => {})

        return () => {
            cancelled = true
        }
    }, [answered, messages, locale])

    return suggested && suggested.messageId === answered?.id
        ? suggested.items
        : NONE
}

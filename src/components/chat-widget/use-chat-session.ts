import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport } from 'ai'
import { useMemo, useState } from 'react'

import type { Locale } from '@/i18n/routing'
import type { ChatUIMessage } from '@/lib/chat/chat.types'

export function useChatSession(locale: Locale) {
    const [verified, setVerified] = useState(
        !process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
    )
    const [challenge, setChallenge] = useState(0)
    const [transport] = useState(
        () =>
            new DefaultChatTransport<ChatUIMessage>({
                fetch: (async (input, init) => {
                    const res = await fetch(input, init)
                    if (res.status === 403) {
                        setVerified(false)
                        setChallenge(n => n + 1)
                    }
                    return res
                }) as typeof fetch,
            })
    )
    const { error, messages, sendMessage, status } = useChat<ChatUIMessage>({
        transport,
    })

    const busy = status === 'submitted' || status === 'streaming'
    const followUps = useMemo(() => {
        const last = messages[messages.length - 1]
        if (last?.role !== 'assistant') return []
        return last.parts.flatMap(p =>
            p.type === 'data-suggestions' ? p.data.items : []
        )
    }, [messages])

    const startSession = (token: null | string) => {
        if (!token) return
        fetch('/api/turnstile', {
            body: JSON.stringify({ token }),
            headers: { 'Content-Type': 'application/json' },
            method: 'POST',
        })
            .then(res => {
                if (res.ok) setVerified(true)
            })
            .catch(() => {})
    }

    const submit = (text: string) => {
        const value = text.trim()
        if (!value || busy || !verified) return false
        void sendMessage({ text: value }, { body: { locale } })
        return true
    }

    return {
        busy,
        challenge,
        error,
        followUps,
        messages,
        startSession,
        submit,
        verified,
    }
}

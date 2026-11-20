'use client'

import { useEffect, useRef } from 'react'

import {
    Turnstile as CloudflareTurnstile,
    type TurnstileInstance,
} from '@marsidev/react-turnstile'

export function Turnstile({
    resetKey = 0,
    onVerify,
}: {
    // Bump after a failed submit: tokens are single-use, so a retry needs a
    // fresh challenge.
    resetKey?: number
    onVerify: (token: string | null) => void
}) {
    const widget = useRef<TurnstileInstance>(null)
    useEffect(() => {
        if (resetKey > 0) widget.current?.reset()
    }, [resetKey])

    const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
    if (!siteKey) return null

    return (
        <CloudflareTurnstile
            ref={widget}
            siteKey={siteKey}
            options={{
                action: 'turnstile-spin-v2',
                // Stay invisible unless Cloudflare actually needs interaction,
                // so the widget never takes layout space in normal use.
                appearance: 'interaction-only',
            }}
            onError={() => onVerify(null)}
            onExpire={() => onVerify(null)}
            onSuccess={onVerify}
        />
    )
}

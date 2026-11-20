'use client'

import type { Ref } from 'react'

import {
    Turnstile as CloudflareTurnstile,
    type TurnstileInstance,
} from '@marsidev/react-turnstile'

export function Turnstile({
    onVerify,
    ref,
}: {
    onVerify: (token: string | null) => void
    ref?: Ref<TurnstileInstance>
}) {
    const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
    if (!siteKey) return null

    return (
        <CloudflareTurnstile
            ref={ref}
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

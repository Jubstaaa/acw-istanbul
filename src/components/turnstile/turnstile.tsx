'use client'

import { Turnstile as CloudflareTurnstile } from '@marsidev/react-turnstile'

export function Turnstile({
    onVerify,
}: {
    onVerify: (token: string | null) => void
}) {
    const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
    if (!siteKey) return null

    return (
        <CloudflareTurnstile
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

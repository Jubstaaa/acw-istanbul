'use client'

import {
    Turnstile as CloudflareTurnstile,
    type TurnstileInstance,
} from '@marsidev/react-turnstile'
import { useEffect, useRef } from 'react'

export function Turnstile({
    onVerify,
    resetKey = 0,
}: {
    onVerify: (token: null | string) => void
    resetKey?: number
}) {
    const widget = useRef<TurnstileInstance>(null)
    useEffect(() => {
        if (resetKey > 0) widget.current?.reset()
    }, [resetKey])

    const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
    if (!siteKey) return null

    return (
        <CloudflareTurnstile
            onError={() => {
                onVerify(null)
            }}
            onExpire={() => {
                onVerify(null)
            }}
            onSuccess={onVerify}
            options={{
                action: 'turnstile-spin-v2',

                appearance: 'interaction-only',
            }}
            ref={widget}
            siteKey={siteKey}
        />
    )
}

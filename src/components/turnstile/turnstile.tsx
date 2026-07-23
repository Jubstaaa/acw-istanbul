'use client'

/* eslint-disable no-unused-vars -- names below are type signatures, not bindings */

import { useEffect, useRef } from 'react'

import Script from 'next/script'

interface TurnstileOptions {
    'action': string
    'appearance': string
    'callback': (_token: string) => void
    'error-callback': () => void
    'expired-callback': () => void
    'sitekey': string
}

interface TurnstileApi {
    render: (_el: HTMLElement, _opts: TurnstileOptions) => string
}

export function Turnstile({
    onVerify,
}: {
    onVerify: (_token: string | null) => void
}) {
    const ref = useRef<HTMLDivElement>(null)
    const rendered = useRef(false)
    const verify = useRef(onVerify)

    const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY

    useEffect(() => {
        verify.current = onVerify
    }, [onVerify])

    useEffect(() => {
        if (!siteKey) return
        const timer = setInterval(() => {
            const api = (window as unknown as { turnstile?: TurnstileApi })
                .turnstile
            if (!api || !ref.current || rendered.current) return
            rendered.current = true
            clearInterval(timer)
            api.render(ref.current, {
                'action': 'turnstile-spin-v2',
                // Stay invisible unless Cloudflare actually needs interaction,
                // so the widget never takes layout space in normal use.
                'appearance': 'interaction-only',
                'callback': token => verify.current(token),
                'error-callback': () => verify.current(null),
                'expired-callback': () => verify.current(null),
                'sitekey': siteKey,
            })
        }, 200)
        return () => clearInterval(timer)
    }, [siteKey])

    if (!siteKey) return null

    return (
        <>
            <Script
                src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
                strategy="afterInteractive"
            />
            <div
                ref={ref}
                className="cf-turnstile"
                data-action="turnstile-spin-v2"
            />
        </>
    )
}

import { type Ref, useEffect, useImperativeHandle } from 'react'

import type { TurnstileInstance } from '@marsidev/react-turnstile'

// Test double for the Turnstile widget: issues a fresh single-use token on
// mount and on every reset, the way the real widget does.
export const fakeWidget = { issued: 0, resets: 0 }

export function FakeTurnstile({
    onVerify,
    ref,
}: {
    onVerify: (token: string | null) => void
    ref?: Ref<TurnstileInstance>
}) {
    useImperativeHandle(
        ref,
        () =>
            ({
                reset: () => {
                    fakeWidget.resets += 1
                    onVerify(`token-${++fakeWidget.issued}`)
                },
            }) as TurnstileInstance
    )
    useEffect(() => {
        onVerify(`token-${++fakeWidget.issued}`)
    }, [onVerify])
    return null
}

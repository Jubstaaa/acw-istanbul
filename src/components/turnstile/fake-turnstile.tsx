import { type Ref, useEffect, useImperativeHandle } from 'react'

import type { TurnstileInstance } from '@marsidev/react-turnstile'

// Test double for @marsidev/react-turnstile: issues a fresh single-use token
// on mount and on every reset, the way the real widget does.
export const fakeWidget = { issued: 0, resets: 0 }

export function FakeTurnstile({
    ref,
    onSuccess,
}: {
    ref?: Ref<TurnstileInstance>
    onSuccess: (token: string) => void
}) {
    useImperativeHandle(
        ref,
        () =>
            ({
                reset: () => {
                    fakeWidget.resets += 1
                    onSuccess(`token-${++fakeWidget.issued}`)
                },
            }) as TurnstileInstance
    )
    useEffect(() => {
        onSuccess(`token-${++fakeWidget.issued}`)
    }, [onSuccess])
    return null
}

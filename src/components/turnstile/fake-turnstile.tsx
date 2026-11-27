import type { TurnstileInstance } from '@marsidev/react-turnstile'

import { type Ref, useEffect, useImperativeHandle } from 'react'

export const fakeWidget = { issued: 0, resets: 0 }

export function FakeTurnstile({
    onSuccess,
    ref,
}: {
    onSuccess: (token: string) => void
    ref?: Ref<TurnstileInstance>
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

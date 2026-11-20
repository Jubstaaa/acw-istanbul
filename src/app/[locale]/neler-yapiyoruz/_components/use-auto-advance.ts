'use client'

import { type FocusEvent, useEffect, useState } from 'react'

// Ticks `advance` every `intervalMs` until the region is hovered or holds
// keyboard focus, so a user reading or operating the controls is never
// overtaken by the rotation (WCAG 2.2.2).
export function useAutoAdvance(advance: () => void, intervalMs: number) {
    const [isHovered, setIsHovered] = useState(false)
    const [hasFocus, setHasFocus] = useState(false)
    const isPaused = isHovered || hasFocus

    useEffect(() => {
        if (isPaused) return
        const timer = setInterval(advance, intervalMs)
        return () => clearInterval(timer)
    }, [advance, intervalMs, isPaused])

    return {
        onBlur: (event: FocusEvent<HTMLElement>) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                setHasFocus(false)
            }
        },
        onFocus: (event: FocusEvent<HTMLElement>) => {
            // A mouse click focuses the button too; only keyboard focus pauses.
            if ((event.target as Element).matches(':focus-visible')) {
                setHasFocus(true)
            }
        },
        onMouseEnter: () => setIsHovered(true),
        onMouseLeave: () => setIsHovered(false),
    }
}

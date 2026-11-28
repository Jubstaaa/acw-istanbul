'use client'

import { type FocusEvent, useEffect, useState } from 'react'

export function useAutoAdvance(advance: () => void, intervalMs: number) {
    const [isHovered, setIsHovered] = useState(false)
    const [hasFocus, setHasFocus] = useState(false)
    const isPaused = isHovered || hasFocus

    useEffect(() => {
        if (isPaused) return
        const timer = setInterval(advance, intervalMs)
        return () => {
            clearInterval(timer)
        }
    }, [advance, intervalMs, isPaused])

    return {
        onBlur: (event: FocusEvent<HTMLElement>) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
                setHasFocus(false)
            }
        },
        onFocus: (event: FocusEvent<HTMLElement>) => {
            if ((event.target as Element).matches(':focus-visible')) {
                setHasFocus(true)
            }
        },
        onMouseEnter: () => {
            setIsHovered(true)
        },
        onMouseLeave: () => {
            setIsHovered(false)
        },
    }
}

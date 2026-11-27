import { describe, expect, test } from 'bun:test'

import { cn, formatDate } from './utils'

describe('cn', () => {
    test('merges conditional classes and lets the later Tailwind class win', () => {
        const off = false as boolean

        expect(cn('px-2 py-1', off && 'hidden', 'px-4')).toBe('py-1 px-4')
    })
})

describe('formatDate', () => {
    test('formats in Turkish by default', () => {
        expect(formatDate('2026-03-05T12:00:00Z')).toBe('5 Mart 2026')
    })

    test('formats in English for any other locale', () => {
        expect(formatDate('2026-03-05T12:00:00Z', 'en')).toBe('March 5, 2026')
    })
})

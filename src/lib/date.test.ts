import { describe, expect, test } from 'bun:test'

import { formatDate } from './date'

describe('formatDate', () => {
    test('formats in Turkish by default', () => {
        expect(formatDate('2026-03-05T12:00:00Z')).toBe('5 Mart 2026')
    })

    test('formats in English for any other locale', () => {
        expect(formatDate('2026-03-05T12:00:00Z', 'en')).toBe('March 5, 2026')
    })
})

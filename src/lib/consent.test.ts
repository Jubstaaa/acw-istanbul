import { describe, expect, test } from 'bun:test'

import { acceptedCategories, CONSENT_COOKIE } from './consent'

const stored = (categories: unknown) =>
    encodeURIComponent(JSON.stringify({ categories, revision: 0 }))

describe('acceptedCategories', () => {
    test('reads the categories the consent library stored', () => {
        expect(acceptedCategories(stored(['necessary', 'marketing']))).toEqual([
            'necessary',
            'marketing',
        ])
    })

    test('accepts an already-decoded cookie value', () => {
        expect(
            acceptedCategories(JSON.stringify({ categories: ['analytics'] }))
        ).toEqual(['analytics'])
    })

    test('treats a missing, malformed or forged cookie as no consent', () => {
        expect(acceptedCategories(undefined)).toEqual([])
        expect(acceptedCategories('not-json')).toEqual([])
        expect(acceptedCategories('%E0%A4%A')).toEqual([])
        expect(acceptedCategories(stored('marketing'))).toEqual([])
        expect(acceptedCategories(stored([1, 2]))).toEqual([])
    })

    test('uses a site-specific cookie name', () => {
        expect(CONSENT_COOKIE).toBe('acw_consent')
    })
})

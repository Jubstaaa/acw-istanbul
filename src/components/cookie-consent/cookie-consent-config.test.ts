import { beforeEach, describe, expect, mock, test } from 'bun:test'

let accepted: string[] = []
const eraseCookies = mock((cookies: unknown) => cookies)
// Bun shares module mocks across test files, so every mock of this module
// exposes the same exports.
mock.module('vanilla-cookieconsent', () => ({
    acceptedCategory: (name: string) => accepted.includes(name),
    eraseCookies,
    getUserPreferences: () => ({ acceptedCategories: accepted }),
    validConsent: () => accepted.length > 0,
}))

const { cookieConsentConfig } = await import('./cookie-consent-config')

const erased = () =>
    eraseCookies.mock.calls.flatMap(([cookies]) => cookies as RegExp[])
const matches = (name: string) => erased().some(re => re.test(name))
const onConsent = () =>
    cookieConsentConfig.onConsent?.({
        cookie: {} as Parameters<
            NonNullable<typeof cookieConsentConfig.onConsent>
        >[0]['cookie'],
    })

beforeEach(() => eraseCookies.mockClear())

describe('cookie consent config', () => {
    test('stores the choice under the cookie the API routes read', () => {
        expect(cookieConsentConfig.cookie?.name).toBe('acw_consent')
    })

    test('gives Accept and Reject equal weight', () => {
        expect(
            cookieConsentConfig.guiOptions?.consentModal?.equalWeightButtons
        ).toBe(true)
    })

    test('offers analytics and marketing as opt-in categories', () => {
        const { categories } = cookieConsentConfig
        expect(Object.keys(categories).sort()).toEqual([
            'analytics',
            'marketing',
            'necessary',
        ])
        expect(categories.analytics?.enabled).toBeFalsy()
        expect(categories.marketing?.enabled).toBeFalsy()
        expect(cookieConsentConfig.mode ?? 'opt-in').toBe('opt-in')
    })

    test('clears leftover tracking cookies of rejected categories on load', () => {
        accepted = ['necessary']
        onConsent()
        for (const name of [
            '_ga',
            '_ga_VY8MFMRP5D',
            '_ym_uid',
            '_clck',
            '_clsk',
            'mdd',
            '_fbp',
            '_gcl_au',
        ]) {
            expect(matches(name)).toBe(true)
        }
    })

    test('keeps the cookies of accepted categories', () => {
        accepted = ['necessary', 'analytics']
        onConsent()
        expect(matches('_ga')).toBe(false)
        expect(matches('_fbp')).toBe(true)
    })
})

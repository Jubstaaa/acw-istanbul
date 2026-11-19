import { afterEach, beforeEach, describe, expect, mock, test } from 'bun:test'

let marketing = false
// Bun shares module mocks across test files, so every mock of this module
// exposes the same exports.
mock.module('vanilla-cookieconsent', () => ({
    acceptedCategory: (name: string) => name === 'marketing' && marketing,
    eraseCookies: () => {},
    getUserPreferences: () => ({ acceptedCategories: [] }),
    validConsent: () => false,
}))

const { trackMetaEvent } = await import('./tracking')

const fetchMock = mock(async () => new Response(null, { status: 200 }))
const fbq = mock(() => {})
const realFetch = globalThis.fetch

beforeEach(() => {
    fetchMock.mockClear()
    fbq.mockClear()
    globalThis.fetch = fetchMock as unknown as typeof fetch
    Object.assign(globalThis, {
        window: { fbq, location: { href: 'https://www.acwistanbul.com/' } },
    })
})

afterEach(() => {
    globalThis.fetch = realFetch
    Reflect.deleteProperty(globalThis, 'window')
})

describe('trackMetaEvent', () => {
    test('sends nothing to Meta without marketing consent', () => {
        marketing = false
        trackMetaEvent('Lead')
        expect(fbq).not.toHaveBeenCalled()
        expect(fetchMock).not.toHaveBeenCalled()
    })

    test('fires the pixel and the server event once marketing is accepted', () => {
        marketing = true
        trackMetaEvent('Lead')
        expect(fbq).toHaveBeenCalledTimes(1)
        expect(fetchMock).toHaveBeenCalledTimes(1)
    })
})

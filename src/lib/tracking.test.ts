import { afterEach, beforeEach, describe, expect, mock, test } from 'bun:test'

let marketing = false

void mock.module('vanilla-cookieconsent', () => ({
    acceptedCategory: (name: string) => name === 'marketing' && marketing,
    eraseCookies: () => {},
    getUserPreferences: () => ({ acceptedCategories: [] }),
    validConsent: () => false,
}))

const { trackAdsConversion, trackMetaEvent } = await import('./tracking')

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

describe('event ids', () => {
    test('are unique, prefixed and accepted by the meta route pattern', () => {
        marketing = true
        trackMetaEvent('Lead')
        trackMetaEvent('Lead')
        const ids = fbq.mock.calls.map(
            call =>
                (
                    call as unknown as [
                        string,
                        string,
                        object,
                        { eventID: string },
                    ]
                )[3].eventID
        )
        expect(new Set(ids).size).toBe(2)
        for (const id of ids) expect(id).toMatch(/^lead_[\w-]{36}$/)
    })
})

describe('trackAdsConversion', () => {
    const gtag = mock(() => {})
    const env = process.env as Record<string, string | undefined>

    afterEach(() => {
        Reflect.deleteProperty(env, 'NEXT_PUBLIC_GOOGLE_ADS_ID')
        Reflect.deleteProperty(env, 'NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL')
    })

    test('sends the conversion built from the env ids', () => {
        gtag.mockClear()
        env.NEXT_PUBLIC_GOOGLE_ADS_ID = 'AW-1'
        env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL = 'label'
        Object.assign(globalThis, { window: { gtag } })
        trackAdsConversion()
        expect(gtag).toHaveBeenCalledWith('event', 'conversion', {
            send_to: 'AW-1/label',
        })
    })

    test('does nothing without the env ids or gtag', () => {
        gtag.mockClear()
        Object.assign(globalThis, { window: { gtag } })
        trackAdsConversion()
        expect(gtag).not.toHaveBeenCalled()
        env.NEXT_PUBLIC_GOOGLE_ADS_ID = 'AW-1'
        env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL = 'label'
        Object.assign(globalThis, { window: {} })
        expect(() => {
            trackAdsConversion()
        }).not.toThrow()
    })
})

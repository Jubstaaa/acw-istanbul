import { GlobalRegistrator } from '@happy-dom/global-registrator'
import { afterAll, beforeAll, describe, expect, mock, test } from 'bun:test'

let accepted: string[] = []
// Bun shares module mocks across test files, so every mock of this module
// exposes the same exports.
mock.module('vanilla-cookieconsent', () => ({
    acceptedCategory: (name: string) => accepted.includes(name),
    eraseCookies: () => {},
    getUserPreferences: () => ({ acceptedCategories: accepted }),
    validConsent: () => accepted.length > 0,
}))

process.env.NEXT_PUBLIC_GA_ID = 'G-TEST'
process.env.NEXT_PUBLIC_GOOGLE_ADS_ID = 'AW-TEST'

// Tag scripts are only inspected, never fetched.
beforeAll(() =>
    GlobalRegistrator.register({
        settings: {
            handleDisabledFileLoadingAsSuccess: true,
        },
    })
)
afterAll(() => GlobalRegistrator.unregister())

const consentUpdates = () =>
    [...document.querySelectorAll('script')]
        .map(s => s.textContent ?? '')
        .filter(code => code.includes("'consent','update'"))

async function choose(categories: string[]) {
    const { act } = await import('react')
    accepted = categories
    await act(async () => {
        window.dispatchEvent(new Event('cc:onChange'))
        await new Promise(resolve => setTimeout(resolve, 0))
    })
}

describe('Analytics', () => {
    test('re-sends the Consent Mode update when a category is added later', async () => {
        Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })
        const { act } = await import('react')
        const { createRoot } = await import('react-dom/client')
        const { Analytics } = await import('./analytics')

        const root = createRoot(
            document.body.appendChild(document.createElement('div'))
        )
        await act(async () => root.render(<Analytics />))
        expect(consentUpdates()).toHaveLength(0)

        await choose(['necessary', 'analytics'])
        expect(consentUpdates().at(-1)).toContain(
            '"analytics_storage":"granted"'
        )
        expect(consentUpdates().at(-1)).toContain('"ad_storage":"denied"')

        await choose(['necessary', 'analytics', 'marketing'])
        expect(consentUpdates().at(-1)).toContain('"ad_storage":"granted"')

        await act(async () => root.unmount())
    })
})

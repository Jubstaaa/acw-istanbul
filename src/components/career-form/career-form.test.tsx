import { GlobalRegistrator } from '@happy-dom/global-registrator'
import {
    afterAll,
    afterEach,
    beforeAll,
    describe,
    expect,
    mock,
    spyOn,
    test,
} from 'bun:test'

import {
    FakeTurnstile,
    fakeWidget,
} from '@/components/turnstile/fake-turnstile'
import { TURNSTILE_HEADER } from '@/lib/career-schema'

import messages from '../../../messages/tr.json'

mock.module('@marsidev/react-turnstile', () => ({ Turnstile: FakeTurnstile }))

process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY = 'site-key'

beforeAll(() => GlobalRegistrator.register())
afterAll(() => GlobalRegistrator.unregister())

const unmounts: (() => Promise<void>)[] = []
afterEach(async () => {
    for (const unmount of unmounts.splice(0)) await unmount()
})

async function renderForm() {
    Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })
    const { act } = await import('react')
    const { createRoot } = await import('react-dom/client')
    const { NextIntlClientProvider } = await import('next-intl')
    const { CareerForm } = await import('./career-form')

    const container = document.body.appendChild(document.createElement('div'))
    const root = createRoot(container)
    await act(async () =>
        root.render(
            <NextIntlClientProvider locale="tr" messages={messages}>
                <CareerForm />
            </NextIntlClientProvider>
        )
    )
    unmounts.push(() => act(async () => root.unmount()))
    return { act, container }
}

function fill(element: HTMLInputElement | HTMLSelectElement, value: string) {
    const prototype = Object.getPrototypeOf(element) as object
    Object.getOwnPropertyDescriptor(prototype, 'value')?.set?.call(
        element,
        value
    )
    element.dispatchEvent(new Event('input', { bubbles: true }))
    element.dispatchEvent(new Event('change', { bubbles: true }))
}

async function submitApplication(
    container: HTMLElement,
    act: (cb: () => Promise<void>) => Promise<void>
) {
    const field = <T extends HTMLElement = HTMLInputElement>(name: string) =>
        container.querySelector<T>(`[name="${name}"]`)!
    await act(async () => {
        fill(field('ad'), 'Ada Lovelace')
        fill(field('telefon'), '05551234567')
        fill(field('email'), 'ada@example.com')
        fill(field<HTMLSelectElement>('pozisyon'), 'Grafiker')
        const cv = field('cv')
        Object.defineProperty(cv, 'files', {
            configurable: true,
            value: [new File(['%PDF'], 'cv.pdf', { type: 'application/pdf' })],
        })
        cv.dispatchEvent(new Event('change', { bubbles: true }))
    })
    await act(async () => {
        field<HTMLFormElement>('ad')
            .closest('form')!
            .dispatchEvent(
                new Event('submit', { bubbles: true, cancelable: true })
            )
        await new Promise(resolve => setTimeout(resolve, 0))
    })
}

const sentTokens = (request: { mock: { calls: unknown[][] } }) =>
    request.mock.calls.map(call =>
        new Headers((call[1] as RequestInit).headers).get(TURNSTILE_HEADER)
    )

describe('CareerForm', () => {
    test('sends the Turnstile token in a header, not in the form body', async () => {
        const request = spyOn(globalThis, 'fetch').mockResolvedValue(
            Response.json({ delivered: true, ok: true })
        )
        const { act, container } = await renderForm()

        await submitApplication(container, act)

        expect(request).toHaveBeenCalledTimes(1)
        expect(sentTokens(request)[0]).toMatch(/^token-/)
        const body = request.mock.calls[0]?.[1]?.body as FormData
        expect(body.has('turnstileToken')).toBe(false)
        request.mockRestore()
    })

    test('shows an error when the network request throws', async () => {
        const request = spyOn(globalThis, 'fetch').mockRejectedValue(
            new TypeError('Failed to fetch')
        )
        const { act, container } = await renderForm()

        await submitApplication(container, act)

        expect(container.querySelector('[role="alert"]')?.textContent).toBe(
            messages.careers.error
        )
        request.mockRestore()
    })

    test('retries with a fresh Turnstile token after a failure', async () => {
        const request = spyOn(globalThis, 'fetch').mockResolvedValue(
            Response.json({ error: 'send_failed', ok: false }, { status: 502 })
        )
        const resetsBefore = fakeWidget.resets
        const { act, container } = await renderForm()

        await submitApplication(container, act)
        await submitApplication(container, act)

        expect(fakeWidget.resets).toBeGreaterThan(resetsBefore)
        const tokens = sentTokens(request)
        expect(tokens).toHaveLength(2)
        expect(tokens[0]).not.toBe(tokens[1])
        request.mockRestore()
    })
})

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

import en from '../../../messages/en.json'
import messages from '../../../messages/tr.json'

void mock.module('@marsidev/react-turnstile', () => ({
    Turnstile: FakeTurnstile,
}))

process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY = 'site-key'

beforeAll(() => GlobalRegistrator.register({ url: 'http://localhost/' }))
afterAll(() => GlobalRegistrator.unregister())

const unmounts: (() => Promise<void>)[] = []
afterEach(async () => {
    for (const unmount of unmounts.splice(0)) await unmount()
})

function fill(element: HTMLInputElement | HTMLSelectElement, value: string) {
    const prototype = Object.getPrototypeOf(element) as object
    Object.getOwnPropertyDescriptor(prototype, 'value')?.set?.call(
        element,
        value
    )
    element.dispatchEvent(new Event('input', { bubbles: true }))
    element.dispatchEvent(new Event('change', { bubbles: true }))
}

async function renderForm(locale: 'en' | 'tr' = 'tr') {
    Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })
    const { act } = await import('react')
    const { createRoot } = await import('react-dom/client')
    const { NextIntlClientProvider } = await import('next-intl')
    const { ContactForm } = await import('./contact-form')

    const container = document.body.appendChild(document.createElement('div'))
    const root = createRoot(container)
    await act(async () =>
        root.render(
            <NextIntlClientProvider
                locale={locale}
                messages={locale === 'en' ? en : messages}>
                <ContactForm />
            </NextIntlClientProvider>
        )
    )
    unmounts.push(() => act(async () => root.unmount()))
    return { act, container }
}

async function submitValidLead(
    container: HTMLElement,
    act: (cb: () => Promise<void>) => Promise<void>
) {
    const field = (name: string) =>
        container.querySelector<HTMLInputElement>(`[name="${name}"]`)!
    await act(async () => {
        fill(field('name'), 'Ada Lovelace')
        fill(field('company'), 'Acme')
        fill(field('phone'), '05551234567')
        fill(field('email'), 'lead@example.com')
        fill(field('sector'), 'Retail')
        fill(
            container.querySelector<HTMLSelectElement>('[name="goal"]')!,
            'Diğer'
        )
    })
    await act(async () => {
        container
            .querySelector('form')!
            .dispatchEvent(
                new Event('submit', { bubbles: true, cancelable: true })
            )
        await new Promise(resolve => setTimeout(resolve, 0))
    })
}

describe('ContactForm', () => {
    test('shows the confirmation once the lead is delivered', async () => {
        const request = spyOn(globalThis, 'fetch').mockResolvedValue(
            Response.json({ delivered: true, ok: true })
        )
        const { act, container } = await renderForm()

        await submitValidLead(container, act)

        expect(container.querySelector('form')).toBeNull()
        expect(container.textContent).toContain(
            'Ön görüşme talebiniz başarıyla alındı.'
        )
        request.mockRestore()
    })

    test('shows an error and keeps the form when the request fails', async () => {
        const request = spyOn(globalThis, 'fetch').mockResolvedValue(
            Response.json({ error: 'send_failed', ok: false }, { status: 502 })
        )
        const { act, container } = await renderForm()

        await submitValidLead(container, act)

        expect(request).toHaveBeenCalledTimes(1)
        expect(container.querySelector('[role="alert"]')?.textContent).toBe(
            messages.contact.error
        )
        expect(container.querySelector('form')).not.toBeNull()
        request.mockRestore()
    })

    test('shows an error when the network request throws', async () => {
        const request = spyOn(globalThis, 'fetch').mockRejectedValue(
            new TypeError('Failed to fetch')
        )
        const { act, container } = await renderForm()

        await submitValidLead(container, act)

        expect(container.querySelector('[role="alert"]')?.textContent).toBe(
            messages.contact.error
        )
        request.mockRestore()
    })

    test('retries with a fresh Turnstile token after a failure', async () => {
        const request = spyOn(globalThis, 'fetch').mockResolvedValue(
            Response.json({ error: 'send_failed', ok: false }, { status: 502 })
        )
        const resetsBefore = fakeWidget.resets
        const { act, container } = await renderForm()

        await submitValidLead(container, act)
        await submitValidLead(container, act)

        expect(fakeWidget.resets).toBeGreaterThan(resetsBefore)
        const tokens = request.mock.calls.map(
            call =>
                (
                    JSON.parse(call[1]?.body as string) as {
                        turnstileToken: string
                    }
                ).turnstileToken
        )
        expect(tokens).toHaveLength(2)
        expect(tokens[0]).not.toBe(tokens[1])
        request.mockRestore()
    })

    test('renders the English copy and keeps the Turkish goal values', async () => {
        const { container } = await renderForm('en')

        expect(container.textContent).toContain(en.contactForm.title)
        const options = [
            ...container.querySelectorAll<HTMLOptionElement>(
                '[name="goal"] option:not([disabled])'
            ),
        ]
        expect(options.map(option => option.textContent)).toEqual(
            Object.values(en.contactForm.goals)
        )
        expect(options.map(option => option.value)).toContain('Diğer')
    })

    test('sends the chosen business model', async () => {
        const request = spyOn(globalThis, 'fetch').mockResolvedValue(
            Response.json({ delivered: true, ok: true })
        )
        const { act, container } = await renderForm()
        const b2c = [...container.querySelectorAll('button')].find(button =>
            button.textContent.includes('B2C')
        )!
        await act(async () => {
            b2c.click()
        })

        await submitValidLead(container, act)

        const sent = JSON.parse(request.mock.calls[0]![1]!.body as string) as {
            businessModel: string
        }
        expect(sent.businessModel).toBe('B2C')
        request.mockRestore()
    })
})

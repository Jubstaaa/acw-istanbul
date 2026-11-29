import type { ComponentProps } from 'react'

import { GlobalRegistrator } from '@happy-dom/global-registrator'
import {
    afterAll,
    afterEach,
    beforeAll,
    describe,
    expect,
    mock,
    test,
} from 'bun:test'

import { buildChatLinkPolicy, type ChatLinkPolicy } from '@/lib/chat/chat-links'

import type { ChatPanel } from './chat-panel'

void mock.module('@/i18n/navigation', () => ({
    Link: ({ children, href }: { children: React.ReactNode; href: string }) => (
        <a href={href}>{children}</a>
    ),
}))

void mock.module('framer-motion', () => ({
    motion: {
        div: ({
            children,
            className,
        }: {
            children: React.ReactNode
            className?: string
        }) => <div className={className}>{children}</div>,
    },
}))

void mock.module('./assistant-robot.webp', () => ({
    default: { height: 57, src: '/robot.webp', width: 57 },
}))

beforeAll(() => GlobalRegistrator.register({ url: 'http://localhost/' }))
afterAll(() => GlobalRegistrator.unregister())

const unmounts: (() => Promise<void>)[] = []
afterEach(async () => {
    for (const unmount of unmounts.splice(0)) await unmount()
})

const policy: ChatLinkPolicy = buildChatLinkPolicy([], 'info@acw.test')

type Session = ComponentProps<typeof ChatPanel>['session']

const session = (overrides: Partial<Session> = {}): Session => ({
    busy: false,
    challenge: 0,
    error: undefined,
    followUps: [],
    messages: [],
    startSession: () => {},
    submit: () => true,
    verified: true,
    ...overrides,
})

async function renderPanel(value: Session) {
    Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })
    const { act } = await import('react')
    const { createRoot } = await import('react-dom/client')
    const { ChatPanel } = await import('./chat-panel')
    const container = document.body.appendChild(document.createElement('div'))
    const root = createRoot(container)
    window.HTMLElement.prototype.scrollTo = () => {}
    await act(async () =>
        root.render(
            <ChatPanel linkPolicy={policy} locale="tr" session={value} />
        )
    )
    unmounts.push(() => act(async () => root.unmount()))
    return { act, container }
}

describe('ChatPanel', () => {
    test('greets and offers the starter suggestions before any message', async () => {
        const { container } = await renderPanel(session())

        expect(container.textContent).toContain('ACW İstanbul asistanıyım')
        expect(container.textContent).toContain('Nasıl teklif alabilirim?')
    })

    test('sends a clicked suggestion through the session', async () => {
        const submit = mock(() => true)
        const { act, container } = await renderPanel(session({ submit }))
        const chip = [...container.querySelectorAll('button')].find(button =>
            button.textContent.includes('Nasıl teklif alabilirim?')
        )!

        await act(async () => chip.click())

        expect(submit).toHaveBeenCalledWith('Nasıl teklif alabilirim?')
    })

    test('keeps send disabled until the visitor is verified', async () => {
        const { container } = await renderPanel(session({ verified: false }))

        expect(
            container.querySelector<HTMLButtonElement>('[aria-label="Send"]')!
                .disabled
        ).toBe(true)
        expect(container.querySelector('input')?.placeholder).toBe(
            'Bağlanıyor…'
        )
    })
})

import { GlobalRegistrator } from '@happy-dom/global-registrator'
import {
    afterAll,
    afterEach,
    beforeAll,
    describe,
    expect,
    test,
} from 'bun:test'

beforeAll(() => GlobalRegistrator.register({ url: 'http://localhost/' }))
afterAll(() => GlobalRegistrator.unregister())

const unmounts: (() => Promise<void>)[] = []
afterEach(async () => {
    for (const unmount of unmounts.splice(0)) await unmount()
    document.body.style.overflow = ''
})

async function renderHost() {
    Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })
    const { act } = await import('react')
    const { createRoot } = await import('react-dom/client')
    const { ModalDialog, useModalTrigger } = await import('./modal-dialog')

    function Host() {
        const { close, open } = useModalTrigger('demo')
        return (
            <>
                <a data-modal="demo" href="#demo">
                    <span>open</span>
                </a>
                <a data-modal="other" href="#other">
                    other
                </a>
                {open && (
                    <ModalDialog label="Demo" onClose={close}>
                        <p>content</p>
                    </ModalDialog>
                )}
            </>
        )
    }

    const container = document.body.appendChild(document.createElement('div'))
    const root = createRoot(container)
    await act(async () => root.render(<Host />))
    unmounts.push(() => act(async () => root.unmount()))
    return { act, container }
}

const dialog = () => document.querySelector('[role="dialog"]')

describe('ModalDialog with useModalTrigger', () => {
    test('opens a labelled modal dialog from a data-modal trigger and locks scroll', async () => {
        const { act, container } = await renderHost()
        expect(dialog()).toBeNull()

        await act(async () =>
            container
                .querySelector<HTMLElement>('[data-modal="demo"] span')!
                .click()
        )

        const titleId = dialog()!.getAttribute('aria-labelledby')!
        expect(document.getElementById(titleId)?.textContent).toBe('Demo')
        expect(document.body.hasAttribute('data-scroll-locked')).toBe(true)
    })

    test('ignores triggers for another modal', async () => {
        const { act, container } = await renderHost()

        await act(async () =>
            container
                .querySelector<HTMLElement>('[data-modal="other"]')!
                .click()
        )

        expect(dialog()).toBeNull()
    })

    test('closes on Escape and restores scrolling', async () => {
        const { act, container } = await renderHost()
        await act(async () =>
            container.querySelector<HTMLElement>('[data-modal="demo"]')!.click()
        )

        await act(async () =>
            document.dispatchEvent(
                new KeyboardEvent('keydown', { bubbles: true, key: 'Escape' })
            )
        )

        expect(dialog()).toBeNull()
        expect(document.body.hasAttribute('data-scroll-locked')).toBe(false)
    })

    test('closes on a click outside the content but not inside it', async () => {
        const { act, container } = await renderHost()
        await act(async () =>
            container.querySelector<HTMLElement>('[data-modal="demo"]')!.click()
        )
        await act(
            () =>
                new Promise(resolve => {
                    setTimeout(resolve, 0)
                })
        )
        const press = (target: HTMLElement) =>
            act(async () => {
                target.dispatchEvent(
                    new PointerEvent('pointerdown', { bubbles: true })
                )
                target.click()
                await Promise.resolve()
            })

        await press(dialog()!.querySelector('p')!)
        expect(dialog()).not.toBeNull()

        await press(
            document.querySelector<HTMLElement>('[data-slot="dialog-overlay"]')!
        )
        expect(dialog()).toBeNull()
    })
})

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
                    <ModalDialog
                        closeLabel="Close"
                        label="Demo"
                        onClose={close}>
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

describe('ModalDialog with useModalTrigger', () => {
    test('opens a native modal dialog from a data-modal trigger and locks scroll', async () => {
        const { act, container } = await renderHost()
        expect(container.querySelector('dialog')).toBeNull()

        await act(async () =>
            container
                .querySelector<HTMLElement>('[data-modal="demo"] span')!
                .click()
        )

        const dialog = container.querySelector('dialog')!
        expect(dialog.open).toBe(true)
        expect(dialog.getAttribute('aria-label')).toBe('Demo')
        expect(document.body.style.overflow).toBe('hidden')
    })

    test('ignores triggers for another modal', async () => {
        const { act, container } = await renderHost()

        await act(async () =>
            container
                .querySelector<HTMLElement>('[data-modal="other"]')!
                .click()
        )

        expect(container.querySelector('dialog')).toBeNull()
    })

    test('closes on Escape (cancel) and restores scrolling', async () => {
        const { act, container } = await renderHost()
        await act(async () =>
            container.querySelector<HTMLElement>('[data-modal="demo"]')!.click()
        )

        await act(async () =>
            container
                .querySelector('dialog')!
                .dispatchEvent(new Event('cancel', { cancelable: true }))
        )

        expect(container.querySelector('dialog')).toBeNull()
        expect(document.body.style.overflow).toBe('')
    })

    test('closes on a backdrop button click but not on a click inside the content', async () => {
        const { act, container } = await renderHost()
        await act(async () =>
            container.querySelector<HTMLElement>('[data-modal="demo"]')!.click()
        )

        await act(async () => container.querySelector('p')!.click())
        expect(container.querySelector('dialog')).not.toBeNull()

        await act(async () =>
            container
                .querySelector<HTMLElement>('[aria-label="Close"]')!
                .click()
        )
        expect(container.querySelector('dialog')).toBeNull()
    })
})

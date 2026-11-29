import type { ReactNode } from 'react'

import { GlobalRegistrator } from '@happy-dom/global-registrator'
import {
    afterAll,
    afterEach,
    beforeAll,
    describe,
    expect,
    spyOn,
    test,
} from 'bun:test'

beforeAll(() => GlobalRegistrator.register({ url: 'http://localhost/' }))
afterAll(() => GlobalRegistrator.unregister())

const unmounts: (() => Promise<void>)[] = []
afterEach(async () => {
    for (const unmount of unmounts.splice(0)) await unmount()
})

function intervals() {
    const started: { callback: () => void; id: number; ms: number }[] = []
    const cleared: number[] = []
    let next = 1000
    const set = spyOn(globalThis, 'setInterval').mockImplementation(((
        callback: () => void,
        ms: number
    ) => {
        const id = next++
        started.push({ callback, id, ms })
        return id
    }) as unknown as typeof setInterval)
    const clear = spyOn(globalThis, 'clearInterval').mockImplementation(((
        id: number
    ) => {
        cleared.push(id)
    }) as unknown as typeof clearInterval)
    unmounts.push(async () => {
        set.mockRestore()
        clear.mockRestore()
    })
    const live = () => started.filter(t => !cleared.includes(t.id))
    return { live }
}

async function render(node: ReactNode) {
    Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })
    const { act } = await import('react')
    const { createRoot } = await import('react-dom/client')
    const container = document.body.appendChild(document.createElement('div'))
    const root = createRoot(container)
    await act(async () => root.render(node))
    const unmount = () => act(async () => root.unmount())
    unmounts.push(unmount)
    return { act, container, unmount }
}

const slides = [
    {
        descriptionEn: 'First en',
        descriptionTr: 'Birinci',
        id: '01',
        titleLine1En: 'One',
        titleLine1Tr: 'Bir',
        titleLine2En: 'One b',
        titleLine2Tr: 'Bir b',
        topTagEn: 'TAG 1',
        topTagTr: 'ETİKET 1',
    },
    {
        descriptionEn: 'Second en',
        descriptionTr: 'İkinci',
        id: '02',
        titleLine1En: 'Two',
        titleLine1Tr: 'İki',
        titleLine2En: 'Two b',
        titleLine2Tr: 'İki b',
        topTagEn: 'TAG 2',
        topTagTr: 'ETİKET 2',
    },
]

describe('HeroSlides', () => {
    test('switches the slide from a keyboard-reachable button', async () => {
        const { HeroSlides } = await import('./hero-slides')
        const { act, container } = await render(
            <HeroSlides isTr slides={slides}>
                <p>actions</p>
            </HeroSlides>
        )
        const second = [...container.querySelectorAll('button')].find(
            b => b.textContent === '02'
        )

        expect(container.querySelector('h1')?.textContent).toBe('Bir')
        expect(second?.getAttribute('aria-pressed')).toBe('false')

        await act(async () => second?.click())

        expect(container.querySelector('h1')?.textContent).toBe('İki')
        expect(second?.getAttribute('aria-pressed')).toBe('true')
        expect(container.textContent).toContain('actions')
    })
})

const brands = ['A', 'B', 'C', 'D', 'E', 'F'].map(name => ({
    name,
    src: `https://acw.fra1.cdn.digitaloceanspaces.com/media/${name}.png`,
}))

describe('BrandsCarousel', () => {
    test('advances every 3.5 s and stops its timer on unmount', async () => {
        const timers = intervals()
        const { BrandsCarousel } = await import('./brands-carousel')
        const { act, container, unmount } = await render(
            <BrandsCarousel brands={brands} title="Brands" />
        )
        const track = () =>
            container.querySelector<HTMLElement>('[style*="translateX"]')!.style
                .transform

        expect(timers.live().map(t => t.ms)).toEqual([3500])
        await act(async () => timers.live()[0]!.callback())
        expect(track()).toBe('translateX(-180px)')

        await unmount()
        expect(timers.live()).toHaveLength(0)
    })

    test('pauses while a control has keyboard focus', async () => {
        const timers = intervals()
        const { BrandsCarousel } = await import('./brands-carousel')
        const { act, container } = await render(
            <BrandsCarousel brands={brands} title="Brands" />
        )

        await act(async () =>
            container.querySelector<HTMLButtonElement>('button')!.focus()
        )

        expect(timers.live()).toHaveLength(0)
    })

    test('keeps rotating after a mouse click focuses a control', async () => {
        const timers = intervals()
        const { BrandsCarousel } = await import('./brands-carousel')
        const { act, container } = await render(
            <BrandsCarousel brands={brands} title="Brands" />
        )
        const next = container.querySelector<HTMLButtonElement>(
            '[aria-label="Next Brand"]'
        )!
        spyOn(next, 'matches').mockReturnValue(false)

        await act(async () => next.focus())

        expect(timers.live().map(t => t.ms)).toEqual([3500])
    })
})

const works = ['W1', 'W2', 'W3'].map(title => ({
    descEn: `${title} en`,
    descTr: `${title} tr`,
    image: `https://acw.fra1.cdn.digitaloceanspaces.com/media/${title}.png`,
    tagEn: 'Tag',
    tagTr: 'Etiket',
    title,
}))

describe('WorksCarousel', () => {
    test('opens a work from its button in a modal dialog that Escape closes', async () => {
        const { WorksCarousel } = await import('./works-carousel')
        const { act, container } = await render(
            <WorksCarousel heading={<h2>Works</h2>} isTr works={works} />
        )
        const open = container.querySelector<HTMLButtonElement>(
            'button[aria-haspopup="dialog"]'
        )!

        expect(open.getAttribute('aria-label')).toBe('W1')
        await act(async () => open.click())
        const dialog = container.querySelector('dialog')!
        expect(dialog.open).toBe(true)
        expect(dialog.textContent).toContain('W1 tr')

        await act(async () =>
            dialog.dispatchEvent(new Event('cancel', { cancelable: true }))
        )
        expect(container.querySelector('dialog')).toBeNull()
    })

    test('keeps each work title out of the button so it stays a heading', async () => {
        const { WorksCarousel } = await import('./works-carousel')
        const { container } = await render(
            <WorksCarousel heading={<h2>Works</h2>} isTr works={works} />
        )

        expect(container.querySelectorAll('h3')).toHaveLength(3)
        expect(container.querySelector('[role="button"]')).toBeNull()
        expect(container.querySelector('button h3')).toBeNull()
    })

    test('keeps every work in the slider and wires both navigation buttons', async () => {
        const { WorksCarousel } = await import('./works-carousel')
        const { act, container } = await render(
            <WorksCarousel heading={<h2>Works</h2>} isTr works={works} />
        )
        const titles = () =>
            [...container.querySelectorAll('h3')].map(h => h.textContent)

        expect(titles()).toEqual(['W1', 'W2', 'W3'])
        for (const label of ['Next Work', 'Previous Work']) {
            await act(async () =>
                container
                    .querySelector<HTMLButtonElement>(
                        `[aria-label="${label}"]`
                    )!
                    .click()
            )
        }
        expect(titles()).toEqual(['W1', 'W2', 'W3'])
    })
})

const testimonials = ['T1', 'T2', 'T3', 'T4', 'T5'].map(name => ({
    logo: `https://acw.fra1.cdn.digitaloceanspaces.com/media/${name}.png`,
    name,
    quoteEn: `${name} en`,
    quoteTr: `${name} tr`,
}))

describe('TestimonialsCarousel', () => {
    test('shows four, advances every 6 s and stops on unmount', async () => {
        const timers = intervals()
        const { TestimonialsCarousel } = await import('./testimonials-carousel')
        const { act, container, unmount } = await render(
            <TestimonialsCarousel
                heading={<h2>Testimonials</h2>}
                isTr
                items={testimonials}
            />
        )
        const quotes = () =>
            [...container.querySelectorAll('p')].map(p => p.textContent)

        expect(quotes()).toEqual(['T1 tr', 'T2 tr', 'T3 tr', 'T4 tr'])
        expect(timers.live().map(t => t.ms)).toEqual([6000])

        await act(async () => timers.live()[0]!.callback())
        expect(quotes()).toEqual(['T2 tr', 'T3 tr', 'T4 tr', 'T5 tr'])

        await unmount()
        expect(timers.live()).toHaveLength(0)
    })
})

import type { ReactNode } from 'react'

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
})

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
    test('switches the slide from a keyboard-reachable radio', async () => {
        const { HeroSlides } = await import('./hero-slides')
        const { act, container } = await render(
            <HeroSlides isTr slides={slides}>
                <p>actions</p>
            </HeroSlides>
        )
        const second = [...container.querySelectorAll('[role="radio"]')].find(
            b => b.textContent === '02'
        ) as HTMLButtonElement | undefined

        expect(container.querySelector('h1')?.textContent).toBe('Bir')
        expect(second?.getAttribute('aria-checked')).toBe('false')

        await act(async () => second?.click())

        expect(container.querySelector('h1')?.textContent).toBe('İki')
        expect(second?.getAttribute('aria-checked')).toBe('true')
        expect(container.textContent).toContain('actions')
    })
})

const brands = ['A', 'B', 'C', 'D', 'E', 'F'].map(name => ({
    name,
    src: `/images/${name}.png`,
}))

describe('BrandsCarousel', () => {
    test('puts every brand in a labelled carousel with both controls', async () => {
        const { BrandsCarousel } = await import('./brands-carousel')
        const { container } = await render(
            <BrandsCarousel brands={brands} title="Brands" />
        )

        expect(
            container.querySelector('[aria-roledescription="carousel"]')
        ).not.toBeNull()
        expect(
            container.querySelectorAll('[aria-roledescription="slide"]')
        ).toHaveLength(brands.length)
        expect(
            container.querySelector('[aria-label="Previous Brand"]')
        ).not.toBeNull()
        expect(
            container.querySelector('[aria-label="Next Brand"]')
        ).not.toBeNull()
    })
})

const works = ['W1', 'W2', 'W3'].map(title => ({
    descEn: `${title} en`,
    descTr: `${title} tr`,
    image: `/images/${title}.png`,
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
        const dialog = () => document.querySelector('[role="dialog"]')
        expect(dialog()?.textContent).toContain('W1 tr')

        await act(async () =>
            document.dispatchEvent(
                new KeyboardEvent('keydown', { bubbles: true, key: 'Escape' })
            )
        )
        expect(dialog()).toBeNull()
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
    logo: `/images/${name}.png`,
    name,
    quoteEn: `${name} en`,
    quoteTr: `${name} tr`,
}))

describe('TestimonialsCarousel', () => {
    test('puts every testimonial in a carousel slide', async () => {
        const { TestimonialsCarousel } = await import('./testimonials-carousel')
        const { container } = await render(
            <TestimonialsCarousel
                heading={<h2>Testimonials</h2>}
                isTr
                items={testimonials}
            />
        )
        const quotes = [...container.querySelectorAll('p')].map(
            p => p.textContent
        )

        expect(quotes).toEqual(['T1 tr', 'T2 tr', 'T3 tr', 'T4 tr', 'T5 tr'])
        expect(
            container.querySelectorAll('[aria-roledescription="slide"]')
        ).toHaveLength(testimonials.length)
    })
})

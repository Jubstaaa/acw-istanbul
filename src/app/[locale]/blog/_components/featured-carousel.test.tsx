import { GlobalRegistrator } from '@happy-dom/global-registrator'
import messages from '@messages/tr.json'
import {
    afterAll,
    afterEach,
    beforeAll,
    describe,
    expect,
    mock,
    test,
} from 'bun:test'

import type { PostMeta } from '@/lib/blog/blog.types'

void mock.module('@/i18n/navigation', () => ({
    Link: ({
        children,
        href,
        ...props
    }: {
        children: React.ReactNode
        href: string
    }) => (
        <a href={href} {...props}>
            {children}
        </a>
    ),
}))

const play = mock(() => undefined)
const autoplayOptions: unknown[] = []
void mock.module('embla-carousel-autoplay', () => ({
    default: (options: unknown) => {
        autoplayOptions.push(options)
        return {
            destroy: () => undefined,
            init: () => undefined,
            name: 'autoplay',
            options,
            play,
        }
    },
}))

beforeAll(() => GlobalRegistrator.register({ url: 'http://localhost/' }))
afterAll(() => GlobalRegistrator.unregister())

const unmounts: (() => Promise<void>)[] = []
afterEach(async () => {
    for (const unmount of unmounts.splice(0)) await unmount()
})

const post = (slug: string): PostMeta => ({
    categories: [],
    categoryNames: ['Kategori'],
    cover: null,
    date: '2026-01-01',
    description: '',
    excerpt: '',
    modified: '2026-01-01',
    slug,
    tags: [],
    title: `Başlık ${slug}`,
})

async function renderCarousel(posts: PostMeta[]) {
    Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })
    const { act } = await import('react')
    const { createRoot } = await import('react-dom/client')
    const { NextIntlClientProvider } = await import('next-intl')
    const { FeaturedCarousel } = await import('./featured-carousel')
    const container = document.body.appendChild(document.createElement('div'))
    const root = createRoot(container)
    await act(async () =>
        root.render(
            <NextIntlClientProvider locale="tr" messages={messages}>
                <FeaturedCarousel posts={posts} />
            </NextIntlClientProvider>
        )
    )
    unmounts.push(() => act(async () => root.unmount()))
    return { act, container }
}

describe('FeaturedCarousel', () => {
    test('renders nothing without posts', async () => {
        const { container } = await renderCarousel([])
        expect(container.innerHTML).toBe('')
    })

    test('renders one linked slide per post with a dot each', async () => {
        const { container } = await renderCarousel([post('a'), post('b')])

        expect(
            [...container.querySelectorAll('a')].map(a =>
                a.getAttribute('href')
            )
        ).toEqual(['/blog/a', '/blog/b'])
        expect(container.querySelectorAll('button')).toHaveLength(2)
        expect(
            container.querySelector('button')?.getAttribute('aria-current')
        ).toBe('true')
    })

    test('shows no dots for a single post', async () => {
        const { container } = await renderCarousel([post('a')])
        expect(container.querySelectorAll('button')).toHaveLength(0)
    })

    test('moves the active dot when a dot is clicked', async () => {
        const { act, container } = await renderCarousel([
            post('a'),
            post('b'),
            post('c'),
        ])
        const dots = container.querySelectorAll('button')

        await act(async () => dots[2]!.click())

        expect(dots[2]!.getAttribute('aria-current')).toBe('true')
        expect(dots[0]!.getAttribute('aria-current')).toBe('false')
    })

    test('waits for the first interaction before it starts sliding, so the first slide stays the largest paint', async () => {
        play.mockClear()
        autoplayOptions.length = 0
        await renderCarousel([post('a'), post('b')])

        expect(autoplayOptions.at(-1)).toMatchObject({ playOnInit: false })
        expect(play).not.toHaveBeenCalled()

        window.dispatchEvent(new Event('scroll'))
        window.dispatchEvent(new Event('pointerdown'))

        expect(play).toHaveBeenCalledTimes(1)
    })
})

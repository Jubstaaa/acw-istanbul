import { describe, expect, mock, test } from 'bun:test'
import { NextIntlClientProvider } from 'next-intl'
import { renderToStaticMarkup } from 'react-dom/server'

let pathname = '/'

void mock.module('@/i18n/navigation', () => ({
    Link: ({
        children,
        href,
        locale,
        replace: _replace,
        target,
        title,
        ...rest
    }: {
        children: React.ReactNode
        className?: string
        href: string
        locale?: string
        replace?: boolean
        target?: string
        title?: string
    }) => (
        <a
            data-locale={locale}
            href={href}
            target={target}
            title={title}
            {...rest}>
            {children}
        </a>
    ),
    usePathname: () => pathname,
}))

const { activeSections, corporateItems, whatWeDoItems } =
    await import('./inner-header.constants')
const { InnerNavDesktop } = await import('./inner-nav-desktop')
const { InnerNavMobile } = await import('./inner-nav-mobile')

const html = (node: React.ReactNode, locale: 'en' | 'tr' = 'tr') =>
    renderToStaticMarkup(
        <NextIntlClientProvider
            locale={locale}
            messages={{}}
            timeZone="Europe/Istanbul">
            {node}
        </NextIntlClientProvider>
    )

describe('activeSections', () => {
    test('flags the services section for any service page', () => {
        expect(activeSections('/grafik-tasarim')).toEqual({
            corporate: false,
            services: true,
        })
        expect(activeSections('/neler-yapiyoruz').services).toBe(true)
    })

    test('flags the corporate section for its pages only', () => {
        expect(activeSections('/ekip')).toEqual({
            corporate: true,
            services: false,
        })
        expect(activeSections('/blog')).toEqual({
            corporate: false,
            services: false,
        })
    })
})

describe('InnerNavDesktop', () => {
    test('lists every service and corporate link once, the deck in a new tab', () => {
        pathname = '/'
        const markup = html(
            <InnerNavDesktop mobileOpen={false} onOpenMobile={() => {}} />
        )

        for (const item of [...whatWeDoItems, ...corporateItems]) {
            expect(markup).toContain(`href="${item.href}"`)
        }
        expect(markup).toMatch(/acw-sunum\.pdf"[^>]*target="_blank"/)
        expect(markup).toContain('Neler Yapıyoruz')
        expect(markup).toContain('Kurumsal')
    })

    test('renders the English labels and marks the current language', () => {
        pathname = '/blog'
        const markup = html(
            <InnerNavDesktop mobileOpen={false} onOpenMobile={() => {}} />,
            'en'
        )

        expect(markup).toContain('Our Services')
        expect(markup).toContain('GET A QUOTE')
        expect(markup).toMatch(
            /aria-current="true"[^>]*data-locale="en"|data-locale="en"[^>]*aria-current="true"/
        )
    })
})

describe('InnerNavMobile', () => {
    test('renders the drawer links when open and nothing when closed', () => {
        pathname = '/blog'
        const closed = html(
            <InnerNavMobile
                onClose={() => {}}
                onToggleServices={() => {}}
                open={false}
                servicesOpen={false}
            />
        )
        expect(closed).not.toContain('href="/blog"')

        const open = html(
            <InnerNavMobile
                onClose={() => {}}
                onToggleServices={() => {}}
                open
                servicesOpen
            />
        )
        expect(open).toContain('href="/blog"')
        expect(open).toContain('href="/grafik-tasarim"')
    })
})

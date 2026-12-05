import messages from '@messages/tr.json'
import { describe, expect, test } from 'bun:test'
import { NextIntlClientProvider } from 'next-intl'
import { renderToStaticMarkup } from 'react-dom/server'

import type { Locale } from '@/i18n/routing'

import { ContactSection } from './contact-section'

function render(headingLevel: 'h1' | 'h2', locale: Locale = 'tr') {
    return renderToStaticMarkup(
        <NextIntlClientProvider locale="tr" messages={messages}>
            <ContactSection headingLevel={headingLevel} locale={locale} />
        </NextIntlClientProvider>
    )
}

const background =
    '/_next/image?url=%2Fimages%2Fbg-acw-istanbul-reklam-ajansi.png'

describe('ContactSection', () => {
    test('is the page heading on the contact page', () => {
        const html = render('h1')

        expect(html).toMatch(/<h1[^>]*>MARKANIZ İÇİN/)
        expect(html).toMatch(/<h2[^>]*>Geniş Bir Mutfak/)
    })

    test('is a section heading inside another page', () => {
        const html = render('h2', 'en')

        expect(html).toMatch(/<h2[^>]*>FOR YOUR BRAND/)
        expect(html).toMatch(/<h3[^>]*>A Wide Kitchen/)
        expect(html).not.toContain('<h1')
    })

    test('loads its shipped background through the image optimiser', () => {
        const html = render('h2')

        expect(html).not.toContain('fra1.digitaloceanspaces.com/acw/')
        expect(html).toContain(background)
    })

    test('defers the background below the fold of another page', () => {
        expect(render('h2')).toContain('loading="lazy"')
    })

    test('loads the background first where it sits above the fold', () => {
        const html = render('h1')

        expect(html).toContain('loading="eager"')
        expect(html).toContain('fetchPriority="high"')
    })

    test('keeps the form and the nine social profiles', () => {
        const html = render('h2')

        expect(html).toContain('<form')
        expect(html.match(/rel="noopener noreferrer nofollow"/g)).toHaveLength(
            9
        )
    })
})

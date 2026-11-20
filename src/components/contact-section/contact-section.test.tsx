import { describe, expect, mock, test } from 'bun:test'
import { renderToStaticMarkup } from 'react-dom/server'

mock.module('@/components/contact-form/contact-form', () => ({
    ContactForm: () => <form data-contact-form />,
}))

const { ContactSection } = await import('./contact-section')

describe('ContactSection', () => {
    test('is the page heading on the contact page', () => {
        const html = renderToStaticMarkup(
            <ContactSection headingLevel="h1" locale="tr" />
        )

        expect(html).toMatch(/<h1[^>]*>MARKANIZ İÇİN/)
        expect(html).not.toContain('<h2')
    })

    test('is a section heading inside another page', () => {
        const html = renderToStaticMarkup(
            <ContactSection headingLevel="h2" locale="en" />
        )

        expect(html).toMatch(/<h2[^>]*>FOR YOUR BRAND/)
        expect(html).not.toContain('<h1')
    })

    test('loads its background through the image optimiser from the CDN', () => {
        const html = renderToStaticMarkup(
            <ContactSection headingLevel="h2" locale="tr" />
        )

        expect(html).not.toContain('fra1.digitaloceanspaces.com/acw/')
        expect(html).toContain(
            '/_next/image?url=https%3A%2F%2Facw.fra1.cdn.digitaloceanspaces.com%2Fmedia%2Fbg-acw-istanbul-reklam-ajansi.png'
        )
        expect(html).toContain('loading="lazy"')
    })

    test('keeps the form and the nine social profiles', () => {
        const html = renderToStaticMarkup(
            <ContactSection headingLevel="h2" locale="tr" />
        )

        expect(html).toContain('data-contact-form')
        expect(html.match(/rel="noopener noreferrer nofollow"/g)).toHaveLength(
            9
        )
    })
})

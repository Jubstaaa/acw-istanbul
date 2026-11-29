import { describe, expect, test } from 'bun:test'
import { NextIntlClientProvider } from 'next-intl'
import { renderToStaticMarkup } from 'react-dom/server'

import messages from '../../../messages/tr.json'
import { FaqAccordion } from './faq-accordion'

const items = [
    { a: 'Cevap bir', q: 'Soru bir' },
    { a: 'Cevap iki', q: 'Soru iki' },
]

const render = (variant: 'light' | 'panel' | 'standalone') =>
    renderToStaticMarkup(
        <NextIntlClientProvider
            locale="tr"
            messages={messages}
            timeZone="Europe/Istanbul">
            <FaqAccordion items={items} variant={variant} />
        </NextIntlClientProvider>
    )

describe('FaqAccordion', () => {
    test.each(['light', 'panel', 'standalone'] as const)(
        '%s renders one exclusive details element per question',
        variant => {
            const html = render(variant)
            expect(html.match(/<details[^>]*name="faq"/g)).toHaveLength(2)
            expect(html.match(/<summary/g)).toHaveLength(2)
            for (const item of items) {
                expect(html).toContain(item.q)
                expect(html).toContain(item.a)
            }
        }
    )

    test('only the panel and standalone variants add the section chrome', () => {
        expect(render('light')).not.toContain('<section')
        expect(render('panel')).toContain('id="sss"')
        expect(render('standalone')).toContain('<section')
    })
})

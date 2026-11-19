import { describe, expect, test } from 'bun:test'
import { renderToStaticMarkup } from 'react-dom/server'

import { JsonLd } from './json-ld'

describe('JsonLd', () => {
    test('cannot be broken out of by a CMS string containing </script>', () => {
        const html = renderToStaticMarkup(
            <JsonLd data={{ name: 'x</script><script>alert(1)</script>' }} />
        )

        expect(html.match(/<\/script>/g)).toHaveLength(1)
        expect(html).toContain('\\u003c/script>')
    })

    test('still serialises valid JSON', () => {
        const html = renderToStaticMarkup(<JsonLd data={{ a: '<b>' }} />)
        const json = html
            .replace(/^<script[^>]*>/, '')
            .replace(/<\/script>$/, '')
        expect(JSON.parse(json)).toEqual({ a: '<b>' })
    })
})

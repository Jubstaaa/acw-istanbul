import { describe, expect, test } from 'bun:test'
import { renderToStaticMarkup } from 'react-dom/server'

import { MarkedText } from './marked-text'

describe('MarkedText', () => {
    test('renders plain text untouched', () => {
        expect(renderToStaticMarkup(<MarkedText text="düz metin" />)).toBe(
            'düz metin'
        )
    })

    test('turns **marked** parts into strong elements', () => {
        const html = renderToStaticMarkup(
            <MarkedText text="önce **vurgu** sonra **iki**" />
        )
        expect(html).toContain(
            '<strong class="text-brand font-bold">vurgu</strong>'
        )
        expect(html).toContain('>iki</strong>')
        expect(html.startsWith('önce ')).toBe(true)
    })
})

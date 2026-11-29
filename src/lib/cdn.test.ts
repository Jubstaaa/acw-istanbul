import { describe, expect, test } from 'bun:test'

import { presentationPdf } from '@/content/site-config'

import { CDN_BASE, cdnStatic } from './cdn'

describe('cdnStatic', () => {
    test('builds URLs under the static folder of the CDN', () => {
        expect(cdnStatic('assets/images/logo-transparent.webp')).toBe(
            'https://acw.fra1.cdn.digitaloceanspaces.com/static/assets/images/logo-transparent.webp'
        )
        expect(cdnStatic('x')).toBe(`${CDN_BASE}/static/x`)
    })

    test('keeps the published presentation deck URL', () => {
        expect(presentationPdf.href).toBe(
            'https://acw.fra1.cdn.digitaloceanspaces.com/static/acw-sunum.pdf'
        )
    })
})

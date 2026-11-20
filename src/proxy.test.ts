import { NextRequest } from 'next/server'

import { describe, expect, test } from 'bun:test'

import proxy from './proxy'

const SITE = 'https://www.acwistanbul.com'
const visit = (path: string) => proxy(new NextRequest(`${SITE}${path}`))

describe('proxy', () => {
    test('redirects a legacy %-slug to the slug Payload stored', async () => {
        const res = await visit('/blog/markalarin-%80i-dijitalde')
        expect(res.status).toBe(301)
        expect(res.headers.get('location')).toBe(
            `${SITE}/blog/markalarin-80i-dijitalde`
        )
    })

    test('answers 404, not 500, to an escape it cannot repair', async () => {
        const res = await visit('/blog/a-%ZZ-%E0%A4%A')
        expect(res.status).toBe(404)
    })

    test('hands a well-formed Turkish path to the locale router', async () => {
        const res = await visit('/blog/%C3%A7ay')
        expect(res.status).toBe(200)
        expect(res.headers.get('x-middleware-rewrite')).toContain(
            '/tr/blog/%C3%A7ay'
        )
    })

    test('upgrades http:// alternates in the Link header to https://', async () => {
        const res = await proxy(new NextRequest('http://www.acwistanbul.com/'))
        const link = res.headers.get('link') ?? ''
        expect(link).toContain('https://www.acwistanbul.com/')
        expect(link).not.toContain('http://')
    })
})

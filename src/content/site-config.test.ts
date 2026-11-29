import { describe, expect, test } from 'bun:test'

import { findNav, mainNav, serviceBySlug, services } from './site-config'

describe('site config', () => {
    test('finds a service by its slug', () => {
        const first = services[0]!
        expect(serviceBySlug(first.slug)).toBe(first)
        expect(serviceBySlug('no-such-service')).toBeUndefined()
    })

    test('gives every service a unique slug', () => {
        const slugs = services.map(service => service.slug)
        expect(new Set(slugs).size).toBe(slugs.length)
    })

    test('finds a navigation item by its href', () => {
        expect(findNav(mainNav, '/hakkimizda').label.tr).toBe('Biz Kimiz')
    })
})

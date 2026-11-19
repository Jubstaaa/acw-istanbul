import { describe, expect, test } from 'bun:test'

import { content } from './content'

describe('site content', () => {
    test('loads the sections the site reads, in both languages', () => {
        expect(content.about.title.tr).not.toBe('')
        expect(content.home.whoWeAre.en).not.toBe('')
        expect(content.privacy.html.tr).not.toBe('')
    })

    test('carries no keys nothing reads', () => {
        expect(Object.keys(content).sort()).toEqual([
            'about',
            'home',
            'privacy',
        ])
    })
})

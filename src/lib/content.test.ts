import { describe, expect, test } from 'bun:test'

import { content, pick, pickList } from './content'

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

describe('pick', () => {
    test('returns the requested language', () => {
        expect(pick({ en: 'Hello', tr: 'Merhaba' }, 'en')).toBe('Hello')
    })

    test('falls back to Turkish, then English, then empty', () => {
        expect(pick({ en: 'Hello', tr: 'Merhaba' }, 'tr')).toBe('Merhaba')
        expect(pick({ en: 'Hello', tr: '' }, 'tr')).toBe('Hello')
        expect(pick({ en: '', tr: 'Merhaba' }, 'en')).toBe('Merhaba')
        expect(pick(undefined, 'en')).toBe('')
    })
})

describe('pickList', () => {
    test('returns the requested language, falling back to Turkish then English', () => {
        expect(pickList({ en: ['a'], tr: ['b'] }, 'en')).toEqual(['a'])
        expect(pickList({ en: [], tr: ['b'] }, 'en')).toEqual(['b'])
        expect(pickList({ en: ['a'], tr: [] }, 'tr')).toEqual(['a'])
        expect(pickList(undefined, 'tr')).toEqual([])
    })
})

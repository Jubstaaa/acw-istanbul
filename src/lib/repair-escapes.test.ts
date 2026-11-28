import { describe, expect, test } from 'bun:test'

import { decodes, repairEscapes } from './repair-escapes'

describe('decodes', () => {
    test.each([
        ['/blog/plain', true],
        ['/blog/%C3%A7ay', true],
        ['/blog/markalarin-%80i', false],
        ['/blog/%E0%A4%A', false],
    ])('%s -> %p', (path, expected) => {
        expect(decodes(path)).toBe(expected)
    })
})

describe('repairEscapes', () => {
    test('drops the "%" of a legacy slug escape that is not UTF-8', () => {
        expect(repairEscapes('/blog/markalarin-%80i')).toBe(
            '/blog/markalarin-80i'
        )
    })

    test('keeps a valid multi-byte Turkish character intact', () => {
        expect(repairEscapes('/blog/%C3%A7ay-%C5%9Feker')).toBe(
            '/blog/%C3%A7ay-%C5%9Feker'
        )
    })

    test('repairs only the broken run in a mixed path', () => {
        expect(repairEscapes('/blog/%C3%A7ok-%80-indirim')).toBe(
            '/blog/%C3%A7ok-80-indirim'
        )
    })

    test('leaves a non-hex escape for the caller to reject', () => {
        expect(repairEscapes('/blog/a-%ZZ')).toBe('/blog/a-%ZZ')
    })
})

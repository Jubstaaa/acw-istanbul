import { describe, expect, test } from 'bun:test'

import { rotate } from './rotate'

describe('rotate', () => {
    const items = ['a', 'b', 'c', 'd', 'e']

    test('starts the list at the given index and wraps the head to the end', () => {
        expect(rotate(items, 2)).toEqual(['c', 'd', 'e', 'a', 'b'])
    })

    test('returns the same order at index 0', () => {
        expect(rotate(items, 0)).toEqual(items)
    })

    test('wraps indexes past the end and below zero', () => {
        expect(rotate(items, 7)).toEqual(rotate(items, 2))
        expect(rotate(items, -1)).toEqual(['e', 'a', 'b', 'c', 'd'])
    })

    test('handles an empty list', () => {
        expect(rotate([], 3)).toEqual([])
    })
})

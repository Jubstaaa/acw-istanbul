import { describe, expect, test } from 'bun:test'

import { type HealthPayload, isHealthy } from './health'

const expected = ['20261119_215831_baseline', '20261119_222635_locales']

function fakePayload({
    applied = expected,
    countFails = false,
}: { applied?: string[]; countFails?: boolean } = {}): HealthPayload {
    return {
        count: () =>
            countFails
                ? Promise.reject(new Error('SQLITE_CANTOPEN'))
                : Promise.resolve({ totalDocs: 1 }),
        find: () =>
            Promise.resolve({
                docs: applied.map(name => ({ batch: 1, name })),
            }),
    }
}

describe('isHealthy', () => {
    test('passes when the database answers and every migration is applied', async () => {
        expect(
            await isHealthy(() => Promise.resolve(fakePayload()), expected)
        ).toBe(true)
    })

    test('fails when the database cannot be read', async () => {
        expect(
            await isHealthy(
                () => Promise.resolve(fakePayload({ countFails: true })),
                expected
            )
        ).toBe(false)
    })

    test('fails when a migration of this release is missing', async () => {
        expect(
            await isHealthy(
                () => Promise.resolve(fakePayload({ applied: [expected[0]!] })),
                expected
            )
        ).toBe(false)
    })

    test('ignores dev-push rows, which are not migrations', async () => {
        const payload: HealthPayload = {
            ...fakePayload({ applied: [expected[0]!] }),
            find: () =>
                Promise.resolve({
                    docs: [
                        { batch: 1, name: expected[0]! },
                        { batch: -1, name: expected[1]! },
                    ],
                }),
        }
        expect(await isHealthy(() => Promise.resolve(payload), expected)).toBe(
            false
        )
    })
    test('fails when Payload cannot start', async () => {
        expect(
            await isHealthy(
                () => Promise.reject(new Error('missing secret')),
                expected
            )
        ).toBe(false)
    })

    test('fails when the release ships no migrations to compare', async () => {
        expect(await isHealthy(() => Promise.resolve(fakePayload()), [])).toBe(
            false
        )
    })
})

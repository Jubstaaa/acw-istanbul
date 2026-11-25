import { beforeEach, describe, expect, mock, test } from 'bun:test'

import type { Locale } from '@/i18n/routing'

const find = mock(async () => ({ docs: [] }))
const findGlobal = mock(async () => ({}))
mock.module('payload', () => ({
    getPayload: async () => ({ find, findGlobal }),
}))
mock.module('@payload-config', () => ({ default: {} }))
const actualCache = await import('next/cache')
mock.module('next/cache', () => ({
    ...actualCache,
    unstable_cache: <T>(fn: T) => fn,
}))

const { getFaq, getLandings, getReferences, getServices, getTeam } =
    await import('./cms')

const localeReaders = {
    getFaq,
    getLandings,
    getReferences,
    getServices,
    getTeam,
}

beforeEach(() => find.mockClear())

describe('locale-keyed CMS reads', () => {
    test.each(Object.entries(localeReaders))(
        '%s refuses a locale the site does not serve, before any query',
        async (_name, read) => {
            // A dotted first segment skips the proxy and reaches [locale] as is;
            // each such string would otherwise become its own cache entry.
            await expect(read('x1.y' as Locale)).rejects.toThrow()
            expect(find).not.toHaveBeenCalled()
        }
    )

    test.each(Object.entries(localeReaders))(
        '%s reads a served locale',
        async (_name, read) => {
            await read('en')
            expect(find).toHaveBeenCalledTimes(1)
        }
    )
})

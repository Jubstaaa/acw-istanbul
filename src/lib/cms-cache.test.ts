import { readdirSync } from 'node:fs'
import path from 'node:path'

import { afterEach, beforeEach, describe, expect, mock, test } from 'bun:test'
import type {
    CollectionConfig,
    GlobalConfig,
    PayloadRequest,
    SanitizedCollectionConfig,
    SanitizedGlobalConfig,
} from 'payload'

const actualCache = await import('next/cache')
const revalidateTag = mock<(tag: string, profile: unknown) => void>(() => {})
mock.module('next/cache', () => ({ ...actualCache, revalidateTag }))

const { CMS_TAGS, revalidateCollection, revalidateGlobal } =
    await import('./cms-cache')

// Collections no page or chat answer reads.
const NOT_RENDERED = new Set(['users'])

const logError = mock<(...args: unknown[]) => void>(() => {})
const req = {
    payload: { logger: { error: logError } },
} as unknown as PayloadRequest

function isConfig(value: unknown): value is CollectionConfig | GlobalConfig {
    return typeof value === 'object' && value !== null && 'slug' in value
}

async function configsIn(folder: string) {
    const dir = path.join(import.meta.dir, '..', folder)
    const files = readdirSync(dir).filter(
        f => f.endsWith('.ts') && !f.endsWith('.test.ts')
    )
    const modules = await Promise.all(
        files.map(f => import(path.join(dir, f)) as Promise<object>)
    )
    return modules.flatMap(m => Object.values(m).filter(isConfig))
}

async function changeTags(config: CollectionConfig | GlobalConfig) {
    revalidateTag.mockClear()
    for (const hook of config.hooks?.afterChange ?? []) {
        await (hook as (args: object) => unknown)({
            collection: config as SanitizedCollectionConfig,
            doc: { id: 1, slug: 'x' },
            global: config as SanitizedGlobalConfig,
            operation: 'update',
            previousDoc: {},
            req,
        })
    }
    return revalidateTag.mock.calls.map(([tag]) => tag)
}

async function deleteTags(config: CollectionConfig) {
    revalidateTag.mockClear()
    for (const hook of config.hooks?.afterDelete ?? []) {
        await (hook as (args: object) => unknown)({
            collection: config as SanitizedCollectionConfig,
            doc: { id: 1, slug: 'x' },
            id: 1,
            req,
        })
    }
    return revalidateTag.mock.calls.map(([tag]) => tag)
}

beforeEach(() => {
    revalidateTag.mockReset()
    logError.mockClear()
    delete process.env.DISABLE_REVALIDATE
})

afterEach(() => {
    delete process.env.DISABLE_REVALIDATE
})

describe('revalidation hooks on every rendered collection', async () => {
    const collections = (await configsIn('collections')) as CollectionConfig[]
    const globals = (await configsIn('globals')) as GlobalConfig[]
    const knownTags = new Set<string>(Object.values(CMS_TAGS))

    test('finds the collections and globals', () => {
        expect(collections.length).toBeGreaterThanOrEqual(9)
        expect(globals.length).toBeGreaterThanOrEqual(1)
    })

    const rendered = collections.filter(c => !NOT_RENDERED.has(c.slug))

    test.each(rendered.map(c => [c.slug, c] as const))(
        '%s revalidates a read tag on change and on delete',
        async (_slug, collection) => {
            const changed = await changeTags(collection)
            const deleted = await deleteTags(collection)
            expect(changed.length).toBeGreaterThan(0)
            expect(deleted).toEqual(changed)
            for (const tag of changed) expect(knownTags).toContain(tag)
        }
    )

    test.each(globals.map(g => [g.slug, g] as const))(
        'global %s revalidates a read tag on change',
        async (_slug, global) => {
            const changed = await changeTags(global)
            expect(changed.length).toBeGreaterThan(0)
            for (const tag of changed) expect(knownTags).toContain(tag)
        }
    )

    test('every read tag is revalidated by some hook', async () => {
        const revalidated = new Set<string>()
        for (const config of [...rendered, ...globals]) {
            for (const tag of await changeTags(config)) revalidated.add(tag)
        }
        expect([...revalidated].sort()).toEqual([...knownTags].sort())
    })
})

describe('revalidateCollection', () => {
    const { afterChange, afterDelete } = revalidateCollection([
        CMS_TAGS.team,
        CMS_TAGS.faq,
    ])
    const call = (args: object) =>
        (afterChange[0] as (a: object) => unknown)({
            doc: { id: 7 },
            req,
            ...args,
        })

    test('expires each tag immediately and returns the doc', async () => {
        expect(await call({})).toEqual({ id: 7 })
        expect(revalidateTag.mock.calls).toEqual([
            [CMS_TAGS.team, { expire: 0 }],
            [CMS_TAGS.faq, { expire: 0 }],
        ])
        expect(afterDelete).toHaveLength(1)
    })

    test('logs a failed revalidation with its tag and keeps going', async () => {
        const error = new Error('static generation store missing')
        revalidateTag.mockImplementationOnce(() => {
            throw error
        })

        expect(await call({})).toEqual({ id: 7 })

        expect(revalidateTag).toHaveBeenCalledTimes(2)
        expect(logError).toHaveBeenCalledTimes(1)
        expect(logError.mock.calls[0]?.[0]).toEqual({
            err: error,
            tag: CMS_TAGS.team,
        })
    })

    test('does nothing while DISABLE_REVALIDATE is set', async () => {
        process.env.DISABLE_REVALIDATE = '1'
        expect(await call({})).toEqual({ id: 7 })
        expect(revalidateTag).not.toHaveBeenCalled()
    })
})

describe('revalidateGlobal', () => {
    test('expires the tags and returns the doc', async () => {
        const { afterChange } = revalidateGlobal([CMS_TAGS.siteSettings])
        const doc = { contact: {} }
        expect(
            await (afterChange[0] as (a: object) => unknown)({ doc, req })
        ).toBe(doc)
        expect(revalidateTag.mock.calls).toEqual([
            [CMS_TAGS.siteSettings, { expire: 0 }],
        ])
    })
})

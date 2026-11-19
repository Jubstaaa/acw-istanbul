import type { MigrateUpArgs } from '@payloadcms/db-sqlite'
import { sql } from '@payloadcms/db-sqlite'
import { drizzle } from '@payloadcms/db-sqlite/drizzle/libsql'
import { describe, expect, it } from 'bun:test'

import { migrations } from './migrations'

// Kept outside src/migrations: Payload's CLI treats every .ts file there as a
// migration.
const [baseline, localesParentIdIndexes] = migrations

const LOCALES_PARENT_ID_INDEXES = [
    'faq_locales_parent_id_idx',
    'landings_locales_parent_id_idx',
    'services_locales_parent_id_idx',
    'team_locales_parent_id_idx',
]

type Db = ReturnType<typeof drizzle>

async function tableNames(db: Db) {
    const rows = await db.all<{ name: string }>(
        sql`SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name`
    )
    return rows.map(row => row.name)
}

async function indexNames(db: Db) {
    const rows = await db.all<{ name: string }>(
        sql`SELECT name FROM sqlite_master WHERE type = 'index' ORDER BY name`
    )
    return rows.map(row => row.name)
}

function run(migration: (typeof migrations)[number] | undefined, db: Db) {
    if (!migration) throw new Error('Migration missing')
    return migration.up({
        db,
        payload: { logger: { info: () => undefined } },
        req: {},
    } as unknown as MigrateUpArgs)
}

function runBaseline(db: Db) {
    return run(baseline, db)
}

describe('baseline migration', () => {
    it('builds the schema on an empty database', async () => {
        const db = drizzle(':memory:')
        await runBaseline(db)
        expect(await tableNames(db)).toEqual(
            expect.arrayContaining(['payload_migrations', 'users'])
        )
    })

    it('leaves a database Payload already initialised untouched', async () => {
        const db = drizzle(':memory:')
        await db.run(
            sql`CREATE TABLE payload_migrations (id integer PRIMARY KEY)`
        )
        await runBaseline(db)
        expect(await tableNames(db)).toEqual(['payload_migrations'])
    })
})

describe('locales _parent_id indexes migration', () => {
    it('adds the indexes production is missing', async () => {
        const db = drizzle(':memory:')
        await runBaseline(db)
        for (const index of LOCALES_PARENT_ID_INDEXES) {
            await db.run(sql.raw(`DROP INDEX \`${index}\``))
        }

        await run(localesParentIdIndexes, db)

        expect(await indexNames(db)).toEqual(
            expect.arrayContaining(LOCALES_PARENT_ID_INDEXES)
        )
    })

    it('is a no-op where the baseline already built them', async () => {
        const db = drizzle(':memory:')
        await runBaseline(db)
        const before = await indexNames(db)

        await run(localesParentIdIndexes, db)

        expect(await indexNames(db)).toEqual(before)
    })
})

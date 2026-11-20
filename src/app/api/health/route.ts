import { NextResponse } from 'next/server'

import config from '@payload-config'
import { getPayload } from 'payload'

import { migrations } from '@/migrations'

import { isHealthy } from './health'

// Every probe must reach the database; a cached answer would hide an outage.
export const dynamic = 'force-dynamic'

const expectedMigrations = migrations.map(migration => migration.name)

export async function GET() {
    const payload = await getPayload({ config })
    const ok = await isHealthy(payload, expectedMigrations)
    return NextResponse.json(
        { status: ok ? 'ok' : 'error' },
        {
            headers: { 'Cache-Control': 'no-store' },
            status: ok ? 200 : 503,
        }
    )
}

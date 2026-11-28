import config from '@payload-config'
import { NextResponse } from 'next/server'
import { getPayload } from 'payload'

import { migrations } from '@/migrations'

import { isHealthy } from './health'

export const dynamic = 'force-dynamic'

const expectedMigrations = migrations.map(migration => migration.name)

export async function GET() {
    const ok = await isHealthy(() => getPayload({ config }), expectedMigrations)
    return NextResponse.json(
        { status: ok ? 'ok' : 'error' },
        {
            headers: { 'Cache-Control': 'no-store' },
            status: ok ? 200 : 503,
        }
    )
}

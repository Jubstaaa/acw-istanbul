import type { PayloadMigration } from '@/payload-types'

export interface HealthPayload {
    count(args: { collection: 'users' }): Promise<{ totalDocs: number }>
    find(args: {
        collection: 'payload-migrations'
        limit: number
        pagination: false
    }): Promise<{ docs: Pick<PayloadMigration, 'batch' | 'name'>[] }>
}

export async function isHealthy(
    loadPayload: () => Promise<HealthPayload>,
    expectedMigrations: readonly string[]
): Promise<boolean> {
    if (expectedMigrations.length === 0) {
        console.error('health: the release lists no migrations')
        return false
    }
    try {
        const payload = await loadPayload()
        await payload.count({ collection: 'users' })
        const { docs } = await payload.find({
            collection: 'payload-migrations',
            limit: 0,
            pagination: false,
        })

        const applied = new Set(
            docs.filter(doc => doc.batch !== -1).map(doc => doc.name)
        )
        const missing = expectedMigrations.filter(name => !applied.has(name))
        if (missing.length > 0) {
            console.error('health: migrations not applied:', missing.join(', '))
            return false
        }
        return true
    } catch (error) {
        console.error('health: database check failed', error)
        return false
    }
}

// The narrow slice of the Payload Local API the check uses, so the check can be
// exercised without booting Payload.
export interface HealthPayload {
    count(args: { collection: 'users' }): Promise<{ totalDocs: number }>
    find(args: {
        collection: 'payload-migrations'
        limit: number
        pagination: false
    }): Promise<{ docs: Record<string, unknown>[] }>
}

/**
 * True when the database answers a real query and every migration this release
 * ships has been applied to it. A prerendered page would answer 200 even with
 * the database gone, which is why the deploy gate probes this instead.
 */
export async function isHealthy(
    payload: HealthPayload,
    expectedMigrations: readonly string[]
): Promise<boolean> {
    try {
        await payload.count({ collection: 'users' })
        const { docs } = await payload.find({
            collection: 'payload-migrations',
            limit: 0,
            pagination: false,
        })
        // batch -1 marks a dev schema push, which applies no migration.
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

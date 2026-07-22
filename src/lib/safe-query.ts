export async function safeQuery<T>(
    fn: () => Promise<T>,
    fallback: T
): Promise<T> {
    try {
        return await fn()
    } catch (error) {
        if (process.env.NEXT_PHASE === 'phase-production-build') {
            console.error(
                '[safe-query] build-time query failed, returning fallback',
                error
            )
            return fallback
        }
        throw error
    }
}

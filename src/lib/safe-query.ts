export async function safeQuery<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
    try {
        return await fn()
    } catch (error) {
        console.warn('[safe-query] query failed, returning fallback', error)
        return fallback
    }
}

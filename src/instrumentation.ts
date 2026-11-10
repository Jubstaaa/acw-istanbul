export function register() {
    if (process.env.NEXT_RUNTIME !== 'nodejs') return

    // The standalone server binds to HOSTNAME (the container's address in
    // Docker), not loopback.
    const host = process.env.HOSTNAME || '127.0.0.1'
    const port = process.env.PORT ?? 3000
    setTimeout(() => {
        fetch(`http://${host}:${port}/api/chat`).catch(() => {})
    }, 5000).unref()
}

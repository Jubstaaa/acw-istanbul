export function register() {
    if (process.env.NEXT_RUNTIME !== 'nodejs') return

    const port = process.env.PORT ?? 3000
    setTimeout(() => {
        fetch(`http://127.0.0.1:${port}/api/chat`).catch(() => {})
    }, 5000).unref()
}

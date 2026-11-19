export type ReadJsonResult =
    { body: unknown; ok: true } | { ok: false; response: Response }

// Route handlers have no default body limit, so the size is checked before
// parsing rather than after the whole body has been buffered into JSON.
export async function readJson(
    req: Request,
    maxBytes: number
): Promise<ReadJsonResult> {
    const tooLarge = {
        ok: false as const,
        response: Response.json({ error: 'too_large' }, { status: 413 }),
    }
    if (Number(req.headers.get('content-length') ?? 0) > maxBytes) {
        return tooLarge
    }

    const text = await req.text()
    if (new TextEncoder().encode(text).byteLength > maxBytes) return tooLarge

    try {
        return { body: JSON.parse(text), ok: true }
    } catch {
        return {
            ok: false,
            response: Response.json({ error: 'invalid_json' }, { status: 400 }),
        }
    }
}

const tooLarge = () =>
    Response.json({ error: 'too_large', ok: false }, { status: 413 })

export type ReadBodyResult =
    | { bytes: Uint8Array<ArrayBuffer>; ok: true }
    | { ok: false; response: Response }

// Route handlers have no default body limit, and req.text()/formData() buffer
// everything they are sent. Content-Length can be absent (chunked) or lie, so
// the stream itself is counted and cancelled as soon as it passes the cap.
export async function readBody(
    req: Request,
    maxBytes: number
): Promise<ReadBodyResult> {
    if (Number(req.headers.get('content-length') ?? 0) > maxBytes) {
        return { ok: false, response: tooLarge() }
    }
    if (!req.body) return { bytes: new Uint8Array(0), ok: true }

    const reader = req.body.getReader()
    const chunks: Uint8Array[] = []
    let size = 0
    for (;;) {
        const { done, value } = await reader.read()
        if (done) break
        size += value.byteLength
        if (size > maxBytes) {
            await reader.cancel()
            return { ok: false, response: tooLarge() }
        }
        chunks.push(value)
    }

    const bytes = new Uint8Array(size)
    let offset = 0
    for (const chunk of chunks) {
        bytes.set(chunk, offset)
        offset += chunk.byteLength
    }
    return { bytes, ok: true }
}

export type ReadJsonResult =
    { body: unknown; ok: true } | { ok: false; response: Response }

export async function readJson(
    req: Request,
    maxBytes: number
): Promise<ReadJsonResult> {
    const read = await readBody(req, maxBytes)
    if (!read.ok) return read

    try {
        return {
            body: JSON.parse(new TextDecoder().decode(read.bytes)),
            ok: true,
        }
    } catch {
        return {
            ok: false,
            response: Response.json({ error: 'invalid_json' }, { status: 400 }),
        }
    }
}

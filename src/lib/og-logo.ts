// The logo used by opengraph-image and apple-icon. Satori inlines it into the
// PNG it generates, so this is a build-time fetch — the browser never makes it
// and the repo carries no image assets. PNG rather than the webp sitting next to
// it in the bucket: Satori's image decoding does not reliably cover webp.
export const OG_LOGO_URL =
    'https://acw.fra1.cdn.digitaloceanspaces.com/static/media/images/logo.png'

export async function fetchOgLogo(url: string): Promise<string> {
    const res = await fetch(url)
    if (!res.ok)
        throw new Error(`OG logo fetch failed: ${url} -> ${res.status}`)
    const bytes = Buffer.from(await res.arrayBuffer())
    return `data:image/png;base64,${bytes.toString('base64')}`
}

import { cdnStatic } from '@/lib/cdn'
export const OG_LOGO_URL = cdnStatic('media/images/logo.png')

export async function fetchOgLogo(url: string): Promise<string> {
    const res = await fetch(url)
    if (!res.ok)
        throw new Error(`OG logo fetch failed: ${url} -> ${res.status}`)
    const bytes = Buffer.from(await res.arrayBuffer())
    return `data:image/png;base64,${bytes.toString('base64')}`
}

import { CDN_BASE } from '@/lib/cdn'

const MEDIA = `${CDN_BASE}/media`

export function iconUrl(section: number, index: number) {
    return media(`section${section}-icon-${index}.png`)
}

export function media(file: string) {
    return `${MEDIA}/${file}`
}

import { services } from '@/content/site-config'

const STATIC_PATHS = new Set([
    '/',
    '/blog',
    '/ekip',
    '/gizlilik-politikasi',
    '/hakkimizda',
    '/iletisim',
    '/neler-yapiyoruz',
    '/referanslar',
    '/sikca-sorulan-sorular',
])

const SERVICE_PATHS = new Set(services.map(s => `/${s.slug}`))

export interface ChatLinkPolicy {
    allowedHosts: Set<string>
    email: string
}

export function buildChatLinkPolicy(
    socialUrls: string[],
    email: string
): ChatLinkPolicy {
    const allowedHosts = new Set(
        socialUrls
            .map(url => {
                try {
                    return new URL(url).host
                } catch {
                    return ''
                }
            })
            .filter(Boolean)
    )
    return { allowedHosts, email: email.toLowerCase() }
}

export function isSafeChatLink(
    href: string | undefined,
    policy: ChatLinkPolicy
): boolean {
    if (!href) return false
    if (href.startsWith('/')) return isAllowedInternalPath(href)
    if (href.startsWith('mailto:')) {
        return href.toLowerCase() === `mailto:${policy.email}`
    }
    if (href.startsWith('tel:')) return true
    try {
        return policy.allowedHosts.has(new URL(href).host)
    } catch {
        return false
    }
}

function isAllowedInternalPath(path: string): boolean {
    const clean = (path.split(/[?#]/)[0] ?? '').replace(/\/+$/, '') || '/'
    if (STATIC_PATHS.has(clean) || SERVICE_PATHS.has(clean)) return true
    return /^\/blog\/[a-z0-9-]+$/.test(clean)
}

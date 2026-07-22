import { services, siteConfig } from '@/lib/site-config'

const STATIC_PATHS = new Set([
    '/',
    '/blog',
    '/ekip',
    '/iletisim',
    '/gizlilik-politikasi',
    '/hakkimizda',
    '/neler-yapiyoruz',
    '/referanslar',
    '/sikca-sorulan-sorular',
])

const SERVICE_PATHS = new Set(services.map(s => `/${s.slug}`))

const ALLOWED_EXTERNAL_HOSTS = new Set(
    Object.values(siteConfig.socials)
        .map(url => {
            try {
                return new URL(url).host
            } catch {
                return ''
            }
        })
        .filter(Boolean)
)

function isAllowedInternalPath(path: string): boolean {
    const clean = path.split(/[?#]/)[0].replace(/\/+$/, '') || '/'
    if (STATIC_PATHS.has(clean) || SERVICE_PATHS.has(clean)) return true
    return /^\/blog\/[a-z0-9-]+$/.test(clean)
}

export function isSafeChatLink(href: string | undefined): boolean {
    if (!href) return false
    if (href.startsWith('/')) return isAllowedInternalPath(href)
    if (href.startsWith('mailto:')) {
        return href.toLowerCase() === `mailto:${siteConfig.contact.email}`
    }
    if (href.startsWith('tel:')) return true
    try {
        return ALLOWED_EXTERNAL_HOSTS.has(new URL(href).host)
    } catch {
        return false
    }
}

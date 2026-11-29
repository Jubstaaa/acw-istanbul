import type { NavItem } from '@/content/site-config'

import { findNav, mainNav, serviceBySlug } from '@/content/site-config'

export const menuLabel = { en: 'Menu', tr: 'Menü' }
export const closeLabel = { en: 'Close menu', tr: 'Menüyü kapat' }

export const ekipNav: NavItem = {
    href: '/ekip',
    label: { en: 'Team', tr: 'Ekip' },
}
export const nelerYapiyoruzNav = findNav(mainNav, '/neler-yapiyoruz')
export const referanslarNav: NavItem = {
    href: '/referanslar',
    label: { en: 'References', tr: 'Referanslar' },
}
export const iletisimNav = findNav(mainNav, '/iletisim')
export const blogNav = findNav(mainNav, '/blog')

const whatWeDoSlugs = [
    'neler-yapiyoruz',
    'sosyal-medya-yonetimi',
    'meta-google-ads-reklam-yonetimi-ve-seo-calismalari',
    'web-tasarim-ve-e-ticaret-yazilim',
    'tanitim-ve-reklam-filmi',
    'yapay-zeka',
    'reklam-fotografciligi',
    'grafik-tasarim',
    'pr-ve-organizasyon',
]

export const whatWeDoItems: NavItem[] = whatWeDoSlugs.map(slug => {
    const service = serviceBySlug(slug)
    if (!service) throw new Error(`services has no ${slug} entry`)

    return { href: `/${slug}`, label: service.title }
})

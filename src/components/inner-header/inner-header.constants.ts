import type { NavItem } from '@/content/site-config'

import {
    findNav,
    mainNav,
    presentationPdf,
    serviceBySlug,
} from '@/content/site-config'

export const menuLabel = { en: 'Menu', tr: 'Menü' }
export const closeLabel = { en: 'Close menu', tr: 'Menüyü kapat' }

const ekipNav: NavItem = {
    href: '/ekip',
    label: { en: 'Team', tr: 'Ekip' },
}
const nelerYapiyoruzNav = findNav(mainNav, '/neler-yapiyoruz')
const referanslarNav: NavItem = {
    href: '/referanslar',
    label: { en: 'References', tr: 'Referanslar' },
}
const iletisimNav = findNav(mainNav, '/iletisim')
const blogNav = findNav(mainNav, '/blog')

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

export interface CorporateItem extends NavItem {
    external?: boolean
}

export const servicesLabel = { en: 'Our Services', tr: 'Neler Yapıyoruz' }
export const corporateLabel = { en: 'Corporate', tr: 'Kurumsal' }
export const quoteLabel = { en: 'GET A QUOTE', tr: 'TEKLİF AL' }
export const quoteTitle = { en: 'Get a Quote', tr: 'Teklif Al' }

export const corporateItems: CorporateItem[] = [
    { href: '/hakkimizda', label: { en: 'About Us', tr: 'Hakkımızda' } },
    ekipNav,
    {
        external: true,
        href: presentationPdf.href,
        label: { en: 'Presentation Catalog', tr: 'Sunum Kataloğu' },
    },
    {
        href: '/insan-kaynaklari',
        label: { en: 'Human Resources', tr: 'İnsan Kaynakları' },
    },
    {
        href: '/bt-hizmetleri',
        label: { en: 'IT Services', tr: 'BT Hizmetleri' },
    },
    {
        href: '/sikca-sorulan-sorular',
        label: { en: 'F.A.Q.', tr: 'S.S.S.' },
    },
]

export const topLevelItems: NavItem[] = [referanslarNav, blogNav, iletisimNav]

export function activeSections(pathname: string) {
    return {
        corporate: corporateItems.some(item => item.href === pathname),
        services:
            pathname === nelerYapiyoruzNav.href ||
            whatWeDoItems.some(item => item.href === pathname),
    }
}

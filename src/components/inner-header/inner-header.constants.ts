import {
    findNav,
    homeLink,
    mainNav,
    moreNav,
    presentationPdf,
    serviceBySlug,
} from '@/lib/site-config'
import type { NavItem } from '@/lib/site-config'

import type { InnerNavLink } from './inner-header.types'

export const menuLabel = { en: 'Menu', tr: 'Menü' }
export const closeLabel = { en: 'Close menu', tr: 'Menüyü kapat' }
export const toggleServicesLabel = {
    en: 'What We Do submenu',
    tr: 'Neler Yapıyoruz alt menüsü',
}
export const bizKimizToggle = { en: 'Who Are We', tr: 'Biz Kimiz' }
export const allServicesLink = { en: 'All Services', tr: 'Tüm Hizmetlerimiz' }

const hakkimizdaItem = { en: 'About Us', tr: 'Hakkımızda' }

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

const insanKaynaklariNav = {
    ...findNav(moreNav, '/insan-kaynaklari'),
    modal: 'insan-kaynaklari',
}
const sssNav = findNav(moreNav, '/sikca-sorulan-sorular')
const btHizmetleriNav: NavItem = {
    href: '/bt-hizmetleri',
    label: serviceBySlug('bt-hizmetleri')!.title,
}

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

export const whatWeDoItems: NavItem[] = whatWeDoSlugs.map(slug => ({
    href: `/${slug}`,
    label: serviceBySlug(slug)!.title,
}))

export const bizKimizItems: InnerNavLink[] = [
    { href: '/hakkimizda', label: hakkimizdaItem },
    { ...presentationPdf, external: true },
    insanKaynaklariNav,
    btHizmetleriNav,
    sssNav,
]

export const mobileTopLinks: NavItem[] = [
    homeLink,
    { href: '/hakkimizda', label: bizKimizToggle },
]

// Ekip sits below the "Neler Yapıyoruz" block, which the mobile menu renders
// between the two lists.
export const mobileBottomLinks: InnerNavLink[] = [
    ekipNav,
    referanslarNav,
    { ...presentationPdf, external: true },
    insanKaynaklariNav,
    btHizmetleriNav,
    sssNav,
    iletisimNav,
    blogNav,
]

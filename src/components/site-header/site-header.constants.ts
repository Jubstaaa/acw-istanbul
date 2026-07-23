import {
    findNav,
    homeLink,
    mainNav,
    moreNav,
    presentationPdf,
    services,
} from '@/lib/site-config'

import type { SlideLink } from './site-header.types'

const btHizmetleri = services.find(s => s.slug === 'bt-hizmetleri')!
const allNav = [...mainNav, ...moreNav]

export const menuLabel = { en: 'Menu', tr: 'Menü' }
export const closeLabel = { en: 'Close menu', tr: 'Menüyü kapat' }

export const slideLinks: SlideLink[] = [
    homeLink,
    findNav(allNav, '/hakkimizda'),
    findNav(allNav, '/neler-yapiyoruz'),
    findNav(allNav, '/ekip'),
    findNav(allNav, '/referanslar'),
    findNav(allNav, '/iletisim'),
    { ...presentationPdf, bold: true, external: true },
    { ...findNav(allNav, '/insan-kaynaklari'), modal: 'insan-kaynaklari' },
    { href: `/${btHizmetleri.slug}`, label: btHizmetleri.title },
    findNav(allNav, '/sikca-sorulan-sorular'),
    findNav(allNav, '/blog'),
]

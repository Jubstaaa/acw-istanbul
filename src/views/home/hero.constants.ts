import {
    findNav,
    homeLink,
    mainNav,
    moreNav,
    presentationPdf,
    services,
} from '@/lib/site-config'
import type { NavItem } from '@/lib/site-config'

import type { HeroBottomLink } from './hero.types'

export const HERO_POSTER =
    'https://acw.fra1.cdn.digitaloceanspaces.com/static/media/video/istanbul-reklam-ajanslari.webp'

export const welcomeLinks: NavItem[] = [
    homeLink,
    findNav(mainNav, '/ekip'),
    findNav(mainNav, '/hakkimizda'),
    findNav(mainNav, '/neler-yapiyoruz'),
    findNav(mainNav, '/referanslar'),
    findNav(mainNav, '/iletisim'),
]

const btHizmetleri = services.find(s => s.slug === 'bt-hizmetleri')!

export const bottomMiddleLinks: HeroBottomLink[] = [
    { ...presentationPdf, bold: true, external: true },
    { ...findNav(moreNav, '/insan-kaynaklari'), modal: 'insan-kaynaklari' },
    { href: `/${btHizmetleri.slug}`, label: btHizmetleri.title },
    findNav(moreNav, '/sikca-sorulan-sorular'),
    findNav(mainNav, '/blog'),
]

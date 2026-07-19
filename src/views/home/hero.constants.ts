import {
    findNav,
    homeLink,
    mainNav,
    moreNav,
    presentationPdf,
    services,
    siteConfig,
} from '@/lib/site-config'
import type { NavItem } from '@/lib/site-config'

import type { HeroBottomLink, HeroSocialLink } from './hero.types'

export const HERO_POSTER = '/media/video/istanbul-reklam-ajanslari.webp'
export const HERO_MAP_URL = 'https://goo.gl/maps/htU6Lfu99LdfJNAD7'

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

export const bottomSocialLinks: HeroSocialLink[] = [
    {
        href: siteConfig.socials.facebook,
        key: 'facebook',
        src: '/assets/images/facebook.png',
    },
    {
        href: siteConfig.socials.twitter,
        key: 'twitter',
        src: '/assets/images/twitter.png',
    },
    {
        href: siteConfig.socials.instagram,
        key: 'instagram',
        src: '/assets/images/instagram.png',
    },
    {
        href: siteConfig.socials.linkedin,
        key: 'linkedin',
        src: '/assets/images/linkedin.png',
    },
    {
        href: siteConfig.socials.youtube,
        key: 'youtube',
        src: '/assets/images/youtube.png',
    },
    {
        href: siteConfig.socials.pinterest,
        key: 'pinterest',
        src: '/assets/images/pinterest.png',
    },
    {
        href: siteConfig.socials.behance,
        key: 'behance',
        src: '/assets/images/Be.png',
    },
    {
        href: 'https://vimeo.com/manage/videos',
        key: 'vimeo',
        src: '/assets/images/Vkontakte.png',
    },
]

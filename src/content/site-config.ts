import type { Locale } from '@/i18n/routing'

type L = Record<Locale, string>

const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://www.acwistanbul.com'

export const siteConfig = {
    creativeDirector: 'Cüneyt Şekerci',
    domain: siteUrl,
    foundedYear: 2000,
    legalName: 'ACW İstanbul Reklam Ajansı',
    name: 'ACW İstanbul',
} as const

export const heroTitle: L = {
    en: 'Istanbul Advertising Agency | 360° Brand and Digital Marketing',
    tr: 'İstanbul Reklam Ajansı | 360° Marka ve Dijital Pazarlama',
}

export const heroQuotes: { author: L; text: L }[] = [
    {
        author: { en: 'F. Mercury', tr: 'F. Mercury' },
        text: { en: 'Show must go on', tr: 'Show must go on...' },
    },
    {
        author: { en: 'Customer', tr: 'Müşteri' },
        text: {
            en: 'Should we enlarge the logo?',
            tr: 'Logoyu bi tık büyütsek mi?',
        },
    },
    {
        author: { en: 'Customer Representative', tr: 'Müşteri Temsilcisi' },
        text: {
            en: 'Can we deliver in the evening?',
            tr: 'Akşama Teslim Edebilir miyiz',
        },
    },
    {
        author: { en: 'Boss', tr: 'Patron' },
        text: {
            en: 'We need to reduce the cost of those',
            tr: 'Bunun maliyetini düşürmemiz gerekir',
        },
    },
    {
        author: { en: 'Art Tractor', tr: 'Art Traktör' },
        text: {
            en: 'Expressive rationality of the concept in demography',
            tr: 'Demografide konseptin dışa vurumsal rasyonalitesi',
        },
    },
    {
        author: { en: 'Customer', tr: 'Müşteri' },
        text: {
            en: 'Will the google see us too?',
            tr: 'Gugıl da bizi görecek mi?',
        },
    },
    {
        author: { en: 'Web-developer', tr: 'Webçi' },
        text: {
            en: 'Wants a separate software',
            tr: 'O ayrı bir yazılım ister',
        },
    },
]

export interface ServiceMeta {
    icon: string
    slug: string
    title: L
}

export const services: ServiceMeta[] = [
    {
        icon: 'Rocket',
        slug: 'neler-yapiyoruz',
        title: {
            en: '360° Advertising and Brand Management',
            tr: '360° Reklam ve Marka Yönetimi',
        },
    },
    {
        icon: 'Share2',
        slug: 'sosyal-medya-yonetimi',
        title: {
            en: 'Social Media Management',
            tr: 'Sosyal Medya Yönetimi',
        },
    },
    {
        icon: 'Search',
        slug: 'meta-google-ads-reklam-yonetimi-ve-seo-calismalari',
        title: {
            en: 'Digital Marketing & SEO',
            tr: 'Dijital Pazarlama',
        },
    },
    {
        icon: 'Code2',
        slug: 'web-tasarim-ve-e-ticaret-yazilim',
        title: {
            en: 'Web Design and E-Commerce Solutions',
            tr: 'Web Sitesi & Yazılım',
        },
    },
    {
        icon: 'Clapperboard',
        slug: 'tanitim-ve-reklam-filmi',
        title: {
            en: 'Promotional and Commercial Film',
            tr: 'Tanıtım ve Reklam Filmi',
        },
    },
    {
        icon: 'Sparkles',
        slug: 'yapay-zeka',
        title: {
            en: 'AI-Powered Solutions',
            tr: 'Yapay Zeka',
        },
    },
    {
        icon: 'Camera',
        slug: 'reklam-fotografciligi',
        title: {
            en: 'Commercial Photography',
            tr: 'Reklam Fotoğrafçılığı',
        },
    },
    {
        icon: 'PenTool',
        slug: 'grafik-tasarim',
        title: {
            en: 'Brand Identity and Design',
            tr: 'Grafik Tasarım',
        },
    },
    {
        icon: 'Megaphone',
        slug: 'pr-ve-organizasyon',
        title: {
            en: 'Public Relations and Events',
            tr: 'PR ve Organizasyon',
        },
    },
    {
        icon: 'Server',
        slug: 'bt-hizmetleri',
        title: {
            en: 'IT Services',
            tr: 'BT Hizmetleri',
        },
    },
]

export interface NavItem {
    href: string
    label: L
}

export function serviceBySlug(slug: string) {
    return services.find(s => s.slug === slug)
}

export const homeLink: NavItem = {
    href: '/',
    label: { en: 'Home', tr: 'Anasayfa' },
}

export function findNav(items: NavItem[], href: string): NavItem {
    const found = items.find(item => item.href === href)
    if (!found) throw new Error('nav item not found')

    return found
}

export const mainNav: NavItem[] = [
    { href: '/hakkimizda', label: { en: 'Who Are We', tr: 'Biz Kimiz' } },
    {
        href: '/neler-yapiyoruz',
        label: { en: 'What We Do', tr: 'Neler Yapıyoruz' },
    },
    { href: '/referanslar', label: { en: 'References', tr: 'Referanslar' } },
    { href: '/ekip', label: { en: 'Team', tr: 'Ekip' } },
    { href: '/blog', label: { en: 'Blog', tr: 'Blog' } },
    { href: '/iletisim', label: { en: 'Contact', tr: 'İletişim' } },
]

export const moreNav: NavItem[] = [
    { href: '/sikca-sorulan-sorular', label: { en: 'FAQ', tr: 'S.S.S.' } },
    {
        href: '/insan-kaynaklari',
        label: { en: 'Careers', tr: 'İnsan Kaynakları' },
    },
]

export const presentationPdf = {
    href: 'https://acw.fra1.cdn.digitaloceanspaces.com/static/acw-sunum.pdf',
    label: { en: 'Presentation', tr: 'Sunum Kataloğu' },
}

export const hrPositions: { label: L; value: string }[] = [
    { label: { en: 'Graphic Designer', tr: 'Grafiker' }, value: 'Grafiker' },
    {
        label: { en: 'Art Director', tr: 'Art Director' },
        value: 'Art Director',
    },
    { label: { en: 'Copywriter', tr: 'Metin Yazarı' }, value: 'Metin Yazarı' },
    {
        label: { en: 'AI Specialist', tr: 'Yapay Zeka Uzmanı' },
        value: 'Yapay Zeka Uzmanı',
    },
    {
        label: { en: 'Creative Director', tr: 'Creative Director' },
        value: 'Creative Director',
    },
    {
        label: { en: 'Social Media Specialist', tr: 'Sosyal Medya Uzmanı' },
        value: 'Sosyal Medya Uzmanı',
    },
    {
        label: { en: 'Video Editor', tr: 'Video Editör' },
        value: 'Video Editör',
    },
    {
        label: { en: 'Motion Designer', tr: 'Motion Designer' },
        value: 'Motion Designer',
    },
    {
        label: { en: 'Web Designer', tr: 'Web Tasarımcı' },
        value: 'Web Tasarımcı',
    },
    {
        label: { en: 'Google Ads Specialist', tr: 'Google Ads Uzmanı' },
        value: 'Google Ads Uzmanı',
    },
    {
        label: { en: 'Meta Ads Specialist', tr: 'Meta Ads Uzmanı' },
        value: 'Meta Ads Uzmanı',
    },
]

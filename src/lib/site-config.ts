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
    en: 'ACW ♥ ISTANBUL CREATIVE WORKSHOP ADVERTISING AGENCY',
    tr: 'ACW ♥ İSTANBUL CREATIVE WORKSHOP REKLAM AJANSI',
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
        icon: 'Code2',
        slug: 'web-tasarim-ve-e-ticaret-yazilim',
        title: {
            en: 'Web Design and E-Commerce Solutions',
            tr: 'Web Sitesi Yazılım',
        },
    },
    {
        icon: 'PenTool',
        slug: 'grafik-tasarim',
        title: { en: 'Brand Identity and Design', tr: 'Grafik Tasarım' },
    },
    {
        icon: 'Share2',
        slug: 'sosyal-medya-yonetimi',
        title: { en: 'Social Media Management', tr: 'Sosyal Medya Yönetimi' },
    },
    {
        icon: 'Search',
        slug: 'meta-google-ads-reklam-yönetimi-ve-seo-calismalari',
        title: {
            en: 'Meta & Google Ads Management and SEO',
            tr: 'Meta, Google ADS Reklam Yönetimi ve SEO Çalışmaları',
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
        icon: 'Camera',
        slug: 'reklam-fotografciligi',
        title: { en: 'Commercial Photography', tr: 'Reklam Fotoğrafçılığı' },
    },
    {
        icon: 'Megaphone',
        slug: 'pr-ve-organizasyon',
        title: { en: 'Public Relations and Events', tr: 'PR ve Organizasyon' },
    },
    {
        icon: 'Server',
        slug: 'bt-hizmetleri',
        title: { en: 'IT Services', tr: 'BT Hizmetleri' },
    },
    {
        icon: 'Sparkles',
        slug: 'yapay-zeka',
        title: { en: 'AI-Powered Solutions', tr: 'Yapay Zeka' },
    },
]

export function serviceBySlug(slug: string) {
    return services.find(s => s.slug === slug)
}

export interface NavItem {
    href: string
    label: L
}

export const homeLink: NavItem = {
    href: '/',
    label: { en: 'Home', tr: 'Anasayfa' },
}

export function findNav(items: NavItem[], href: string): NavItem {
    return items.find(item => item.href === href)!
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
    { label: { en: 'Web Developer', tr: 'Web Yazılım' }, value: 'Web Yazılım' },
    { label: { en: 'Graphic Designer', tr: 'Grafiker' }, value: 'Grafiker' },
    { label: { en: '3D Artist', tr: '3D Artist' }, value: '3D Artist' },
    {
        label: { en: 'Social Media Management', tr: 'Sosyal Medya Yönetimi' },
        value: 'Sosyal Medya Yönetimi',
    },
    { label: { en: 'Copywriter', tr: 'Metin Yazarı' }, value: 'Metin Yazarı' },
    {
        label: { en: 'Creative Director', tr: 'Kreatif Direktör' },
        value: 'Kreatif Direktör',
    },
]

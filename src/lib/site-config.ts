import type { Locale } from '@/i18n/routing'

type L = Record<Locale, string>

// Canonical base URL. Prefer an explicit NEXT_PUBLIC_SITE_URL (set to the
// final domain in production), otherwise fall back to the Vercel-provided
// production domain so previews/deploys self-reference correctly.
const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : 'https://www.acwistanbul.com')

export const siteConfig = {
    contact: {
        address:
            'Mecidiyeköy Mah. Şehit Ahmet Sk. İz Çınar Konakları No:12/14 D:1, Şişli / İstanbul',
        email: 'acw@acwistanbul.com',
        mapEmbedUrl:
            'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3008.343450359669!2d28.992203815415717!3d41.061484679295404!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cab703636e8f05%3A0x74257e22a962aadf!2sACW%20%C4%B0stanbul%20Reklam%20Ajans%C4%B1!5e0!3m2!1str!2str!4v1566991523484!5m2!1str!2str',
        mapLat: 41.061484,
        mapLng: 28.992203,
        phones: ['+90 212 216 0119', '+90 532 645 33 80'],
    },
    creativeDirector: 'Cüneyt Şekerci',
    domain: siteUrl,
    foundedYear: 2000,
    legalName: 'ACW İstanbul Reklam Ajansı',
    name: 'ACW İstanbul',
    socials: {
        behance: 'https://www.behance.net/acwistanbul',
        facebook: 'https://www.facebook.com/acwistanbul',
        instagram: 'https://www.instagram.com/acwistanbull/',
        linkedin:
            'https://www.linkedin.com/in/acw-istanbul-reklam-ajansi-5b201b123/',
        pinterest: 'https://tr.pinterest.com/acwistanbul/',
        presentation: '/acw-sunum.pdf',
        twitter: 'https://twitter.com/acwistanbul',
        youtube: 'https://www.youtube.com/channel/UCLX7uF7CBQyblR5yl9E0Wnw',
    },
} as const

// Hero slider quotes — exact strings from the original site (TR: welcome.php, EN: /en).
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
        slug: 'icerik-yonetimi-ve-seo-calismalari',
        title: {
            en: 'Content Strategy and SEO',
            tr: 'İçerik Yönetimi ve SEO Çalışmaları',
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

// Shared "home" entry, prepended to nav lists that reproduce the legacy
// menu/welcome-nav order (not part of `mainNav`/`moreNav` since those map
// 1:1 to the header's visible links).
export const homeLink: NavItem = {
    href: '/',
    label: { en: 'Home', tr: 'Anasayfa' },
}

export function findNav(items: NavItem[], href: string): NavItem {
    return items.find(item => item.href === href)!
}

// Primary navigation shown in the desktop header.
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

// Secondary navigation — footer + mobile drawer (from the original menu).
export const moreNav: NavItem[] = [
    { href: '/sikca-sorulan-sorular', label: { en: 'FAQ', tr: 'S.S.S.' } },
    {
        href: '/insan-kaynaklari',
        label: { en: 'Careers', tr: 'İnsan Kaynakları' },
    },
]

// External / static PDF link (not a localized route) from the original menu.
export const presentationPdf = {
    href: '/acw-sunum.pdf',
    label: { en: 'Presentation', tr: 'Sunum Kataloğu' },
}

// Position options for the Human Resources (İnsan Kaynakları) application
// form. `value` is submitted as-is (kept in Turkish so the internal team's
// notification email stays consistent regardless of which locale the
// applicant used); `label` is what the select shows per locale.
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

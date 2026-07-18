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
    name: 'ACW İstanbul',
    legalName: 'ACW İstanbul Reklam Ajansı',
    domain: siteUrl,
    creativeDirector: 'Cüneyt Şekerci',
    foundedYear: 2000,
    contact: {
        address: 'Mecidiyeköy Mah. Şehit Ahmet Sk. İz Çınar Konakları No:12/14 D:1, Şişli / İstanbul',
        phones: ['+90 212 216 0119', '+90 532 645 33 80'],
        email: 'acw@acwistanbul.com',
        mapLat: 41.061484,
        mapLng: 28.992203,
        mapEmbedUrl:
            'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3008.343450359669!2d28.992203815415717!3d41.061484679295404!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cab703636e8f05%3A0x74257e22a962aadf!2sACW%20%C4%B0stanbul%20Reklam%20Ajans%C4%B1!5e0!3m2!1str!2str!4v1566991523484!5m2!1str!2str',
    },
    socials: {
        instagram: 'https://www.instagram.com/acwistanbull/',
        facebook: 'https://www.facebook.com/acwistanbul',
        twitter: 'https://twitter.com/acwistanbul',
        linkedin: 'https://www.linkedin.com/in/acw-istanbul-reklam-ajansi-5b201b123/',
        youtube: 'https://www.youtube.com/channel/UCLX7uF7CBQyblR5yl9E0Wnw',
        behance: 'https://www.behance.net/acwistanbul',
        pinterest: 'https://tr.pinterest.com/acwistanbul/',
        presentation: '/acw-sunum.pdf',
    },
} as const

// Hero slider quotes — exact strings from the original site (TR: welcome.php, EN: /en).
export const heroTitle: L = {
    tr: 'ACW ♥ İSTANBUL CREATIVE WORKSHOP REKLAM AJANSI',
    en: 'ACW ♥ ISTANBUL CREATIVE WORKSHOP ADVERTISING AGENCY',
}

export const heroQuotes: { text: L; author: L }[] = [
    { text: { tr: 'Show must go on...', en: 'Show must go on' }, author: { tr: 'F. Mercury', en: 'F. Mercury' } },
    {
        text: { tr: 'Logoyu bi tık büyütsek mi?', en: 'Should we enlarge the logo?' },
        author: { tr: 'Müşteri', en: 'Customer' },
    },
    {
        text: { tr: 'Akşama Teslim Edebilir miyiz', en: 'Can we deliver in the evening?' },
        author: { tr: 'Müşteri Temsilcisi', en: 'Customer Representative' },
    },
    {
        text: { tr: 'Bunun maliyetini düşürmemiz gerekir', en: 'We need to reduce the cost of those' },
        author: { tr: 'Patron', en: 'Boss' },
    },
    {
        text: {
            tr: 'Demografide konseptin dışa vurumsal rasyonalitesi',
            en: 'Expressive rationality of the concept in demography',
        },
        author: { tr: 'Art Traktör', en: 'Art Tractor' },
    },
    {
        text: { tr: 'Gugıl da bizi görecek mi?', en: 'Will the google see us too?' },
        author: { tr: 'Müşteri', en: 'Customer' },
    },
    {
        text: { tr: 'O ayrı bir yazılım ister', en: 'Wants a separate software' },
        author: { tr: 'Webçi', en: 'Web-developer' },
    },
]

export interface ServiceMeta {
    slug: string
    icon: string
    title: L
}

export const services: ServiceMeta[] = [
    {
        slug: 'web-tasarim-ve-e-ticaret-yazilim',
        icon: 'Code2',
        title: { tr: 'Web Sitesi Yazılım', en: 'Web Design and E-Commerce Solutions' },
    },
    {
        slug: 'grafik-tasarim',
        icon: 'PenTool',
        title: { tr: 'Grafik Tasarım', en: 'Brand Identity and Design' },
    },
    {
        slug: 'sosyal-medya-yonetimi',
        icon: 'Share2',
        title: { tr: 'Sosyal Medya Yönetimi', en: 'Social Media Management' },
    },
    {
        slug: 'icerik-yonetimi-ve-seo-calismalari',
        icon: 'Search',
        title: { tr: 'İçerik Yönetimi ve SEO Çalışmaları', en: 'Content Strategy and SEO' },
    },
    {
        slug: 'tanitim-ve-reklam-filmi',
        icon: 'Clapperboard',
        title: { tr: 'Tanıtım ve Reklam Filmi', en: 'Promotional and Commercial Film' },
    },
    {
        slug: 'reklam-fotografciligi',
        icon: 'Camera',
        title: { tr: 'Reklam Fotoğrafçılığı', en: 'Commercial Photography' },
    },
    {
        slug: 'pr-ve-organizasyon',
        icon: 'Megaphone',
        title: { tr: 'PR ve Organizasyon', en: 'Public Relations and Events' },
    },
    {
        slug: 'bt-hizmetleri',
        icon: 'Server',
        title: { tr: 'BT Hizmetleri', en: 'IT Services' },
    },
    {
        slug: 'yapay-zeka',
        icon: 'Sparkles',
        title: { tr: 'Yapay Zeka', en: 'AI-Powered Solutions' },
    },
]

export function serviceBySlug(slug: string) {
    return services.find((s) => s.slug === slug)
}

export interface NavItem {
    href: string
    label: L
}

// Shared "home" entry, prepended to nav lists that reproduce the legacy
// menu/welcome-nav order (not part of `mainNav`/`moreNav` since those map
// 1:1 to the header's visible links).
export const homeLink: NavItem = { href: '/', label: { tr: 'Anasayfa', en: 'Home' } }

export function findNav(items: NavItem[], href: string): NavItem {
    return items.find((item) => item.href === href)!
}

// Primary navigation shown in the desktop header.
export const mainNav: NavItem[] = [
    { href: '/hakkimizda', label: { tr: 'Biz Kimiz', en: 'Who Are We' } },
    { href: '/neler-yapiyoruz', label: { tr: 'Neler Yapıyoruz', en: 'What We Do' } },
    { href: '/referanslar', label: { tr: 'Referanslar', en: 'References' } },
    { href: '/ekip', label: { tr: 'Ekip', en: 'Team' } },
    { href: '/blog', label: { tr: 'Blog', en: 'Blog' } },
    { href: '/iletisim', label: { tr: 'İletişim', en: 'Contact' } },
]

// Secondary navigation — footer + mobile drawer (from the original menu).
export const moreNav: NavItem[] = [
    { href: '/sikca-sorulan-sorular', label: { tr: 'S.S.S.', en: 'FAQ' } },
    { href: '/insan-kaynaklari', label: { tr: 'İnsan Kaynakları', en: 'Careers' } },
]

// External / static PDF link (not a localized route) from the original menu.
export const presentationPdf = { href: '/acw-sunum.pdf', label: { tr: 'Sunum Kataloğu', en: 'Presentation' } }

// Position options for the Human Resources (İnsan Kaynakları) application
// form. `value` is submitted as-is (kept in Turkish so the internal team's
// notification email stays consistent regardless of which locale the
// applicant used); `label` is what the select shows per locale.
export const hrPositions: { value: string; label: L }[] = [
    { value: 'Web Yazılım', label: { tr: 'Web Yazılım', en: 'Web Developer' } },
    { value: 'Grafiker', label: { tr: 'Grafiker', en: 'Graphic Designer' } },
    { value: '3D Artist', label: { tr: '3D Artist', en: '3D Artist' } },
    {
        value: 'Sosyal Medya Yönetimi',
        label: { tr: 'Sosyal Medya Yönetimi', en: 'Social Media Management' },
    },
    { value: 'Metin Yazarı', label: { tr: 'Metin Yazarı', en: 'Copywriter' } },
    { value: 'Kreatif Direktör', label: { tr: 'Kreatif Direktör', en: 'Creative Director' } },
]

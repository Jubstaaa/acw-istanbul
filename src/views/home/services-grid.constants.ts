import type { Locale } from '@/i18n/routing'

export interface WorkListItem {
    label: Record<Locale, [string, string]>
    slug: string
}

export const WORK_LIST: WorkListItem[] = [
    {
        label: {
            en: ['Brand Identity', 'and Design'],
            tr: ['Grafik', 'Tasarım'],
        },
        slug: 'grafik-tasarim',
    },
    {
        label: {
            en: ['Social Media', 'Management'],
            tr: ['Sosyal Medya', 'Yönetimi'],
        },
        slug: 'sosyal-medya-yonetimi',
    },
    {
        label: {
            en: ['Web Design and', 'E-Commerce'],
            tr: ['Web Sitesi', 'Yazılım'],
        },
        slug: 'web-tasarim-ve-e-ticaret-yazilim',
    },
    {
        label: {
            en: ['Promotional and', 'Commercial Film'],
            tr: ['Tanıtım ve', 'Reklam Filmi'],
        },
        slug: 'tanitim-ve-reklam-filmi',
    },
    {
        label: {
            en: ['Content Strategy', 'and SEO'],
            tr: ['İçerik Yönetimi ve', 'SEO Çalışmaları'],
        },
        slug: 'icerik-yonetimi-ve-seo-calismalari',
    },
    {
        label: { en: ['AI-Powered', 'Solutions'], tr: ['Yapay', 'Zeka'] },
        slug: 'yapay-zeka',
    },
    {
        label: {
            en: ['Commercial', 'Photography'],
            tr: ['Reklam', 'Fotoğrafçılığı'],
        },
        slug: 'reklam-fotografciligi',
    },
    {
        label: {
            en: ['Public Relations', 'and Events'],
            tr: ['PR ve', 'Organizasyon'],
        },
        slug: 'pr-ve-organizasyon',
    },
]

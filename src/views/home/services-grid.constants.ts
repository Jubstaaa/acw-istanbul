import type { Locale } from '@/i18n/routing'

export interface WorkListItem {
    label: Record<Locale, [string, string]>
    slug: string
}

export const WORK_LIST: WorkListItem[] = [
    {
        label: {
            en: ['360° Advertising', 'and Management'],
            tr: ['360° Reklam ve', 'Marka Yönetimi'],
        },
        slug: 'neler-yapiyoruz',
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
            en: ['Digital Marketing', '& SEO'],
            tr: ['Dijital', 'Pazarlama'],
        },
        slug: 'meta-google-ads-reklam-yonetimi-ve-seo-calismalari',
    },
    {
        label: {
            en: ['Web Design and', 'E-Commerce'],
            tr: ['Web Sitesi', '& Yazılım'],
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
            en: ['AI-Powered', 'Solutions'],
            tr: ['Yapay', 'Zeka'],
        },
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
            en: ['Brand Identity', 'and Design'],
            tr: ['Grafik', 'Tasarım'],
        },
        slug: 'grafik-tasarim',
    },
    {
        label: {
            en: ['Public Relations', 'and Events'],
            tr: ['PR ve', 'Organizasyon'],
        },
        slug: 'pr-ve-organizasyon',
    },
]

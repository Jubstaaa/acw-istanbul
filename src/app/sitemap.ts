import type { MetadataRoute } from 'next'
import { routing } from '@/i18n/routing'
import { siteConfig } from '@/lib/site-config'
import { services } from '@/lib/site-config'
import { getPostSlugs, getCategoriesWithCounts } from '@/lib/blog'

const staticPaths = [
    '',
    'hakkimizda',
    'neler-yapiyoruz',
    'referanslar',
    'ekip',
    'iletisim',
    'sikca-sorulan-sorular',
    'gizlilik-politikasi',
    'blog',
]

function url(locale: string, path: string) {
    const prefix = locale === routing.defaultLocale ? '' : `/${locale}`
    const suffix = path ? `/${path}` : ''
    return `${siteConfig.domain}${prefix}${suffix}`
}

export default function sitemap(): MetadataRoute.Sitemap {
    const entries: MetadataRoute.Sitemap = []
    const paths = [
        ...staticPaths,
        ...services.map((s) => s.slug),
        ...getCategoriesWithCounts().map((c) => `blog/kategori/${c.slug}`),
        ...getPostSlugs().map((slug) => `blog/${slug}`),
    ]

    for (const locale of routing.locales) {
        for (const path of paths) {
            entries.push({
                url: url(locale, path),
                changeFrequency: path.startsWith('blog/') ? 'monthly' : 'weekly',
                priority: path === '' ? 1 : path.startsWith('blog/') ? 0.6 : 0.8,
            })
        }
    }
    return entries
}

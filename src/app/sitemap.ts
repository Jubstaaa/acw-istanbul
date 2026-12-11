import type { MetadataRoute } from 'next'

import { services } from '@/content/site-config'
import {
    getAllPosts,
    getCategoriesWithCounts,
    getPostSlugs,
} from '@/lib/blog/blog'
import { getLandings } from '@/lib/cms/cms'
import { absoluteUrl as abs } from '@/lib/seo/seo'

const staticPaths = [
    '',
    'hakkimizda',
    'neler-yapiyoruz',
    'referanslar',
    'ekip',
    'iletisim',
    'sikca-sorulan-sorular',
    'insan-kaynaklari',
    'blog',
]

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const [allPosts, cats, slugs, landings] = await Promise.all([
        getAllPosts(),
        getCategoriesWithCounts(),
        getPostSlugs(),
        getLandings('tr'),
    ])
    const postDates = new Map(allPosts.map(p => [p.slug, p.modified || p.date]))
    const landingSlugs = new Set(landings.map(l => l.slug))

    // A service slug can also be a static path (neler-yapiyoruz), so dedupe.
    const paths = new Set([
        ...staticPaths,
        ...services.map(s => s.slug),
        ...landings.map(l => l.slug),
        ...cats.map(c => `blog/kategori/${c.slug}`),
        ...slugs.map(slug => `blog/${slug}`),
    ])

    return [...paths].map(path => {
        const slug =
            path.startsWith('blog/') && !path.startsWith('blog/kategori/')
                ? path.slice('blog/'.length)
                : null
        const isPost = slug !== null && postDates.has(slug)
        const isBlog = path === 'blog' || path.startsWith('blog/')
        const isTrOnly = isBlog || landingSlugs.has(path)
        return {
            alternates: {
                languages: isTrOnly
                    ? { tr: abs('tr', path) }
                    : { en: abs('en', path), tr: abs('tr', path) },
            },
            changeFrequency: isPost ? 'monthly' : 'weekly',
            // Only posts have a real modification date; a request-time date
            // would tell crawlers every page changed on every fetch.
            ...(isPost ? { lastModified: postDates.get(slug) } : {}),
            priority: path === '' ? 1 : isPost ? 0.6 : 0.8,
            url: abs('tr', path),
        }
    })
}

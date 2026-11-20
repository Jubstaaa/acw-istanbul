import type { MetadataRoute } from 'next'

import {
    getAllPosts,
    getCategoriesWithCounts,
    getPostSlugs,
} from '@/lib/blog/blog'
import { getLandings } from '@/lib/cms'
import { localizedPath } from '@/lib/seo'
import { siteConfig } from '@/lib/site-config'
import { services } from '@/lib/site-config'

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

function abs(locale: 'tr' | 'en', path: string) {
    return `${siteConfig.domain}${localizedPath(locale, path)}`
}

// Read on each request: the build has an empty database, and the post and
// landing lists come from cached reads (unstable_cache), so this stays cheap.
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

    const paths = [
        ...staticPaths,
        ...services.map(s => s.slug),
        ...landings.map(l => l.slug),
        ...cats.map(c => `blog/kategori/${c.slug}`),
        ...slugs.map(slug => `blog/${slug}`),
    ]

    return paths.map(path => {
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
            lastModified: isPost ? postDates.get(slug!) : new Date(),
            priority: path === '' ? 1 : isPost ? 0.6 : 0.8,
            url: abs('tr', path),
        }
    })
}

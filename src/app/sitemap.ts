import type { MetadataRoute } from 'next'
import { siteConfig } from '@/lib/site-config'
import { services } from '@/lib/site-config'
import { getAllPosts, getPostSlugs, getCategoriesWithCounts } from '@/lib/blog'
import { localizedPath } from '@/lib/seo'

const staticPaths = [
    '',
    'hakkimizda',
    'neler-yapiyoruz',
    'referanslar',
    'ekip',
    'iletisim',
    'sikca-sorulan-sorular',
    'blog',
]

function abs(locale: 'tr' | 'en', path: string) {
    return `${siteConfig.domain}${localizedPath(locale, path)}`
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const [allPosts, cats, slugs] = await Promise.all([
        getAllPosts(),
        getCategoriesWithCounts(),
        getPostSlugs(),
    ])
    const postDates = new Map(allPosts.map((p) => [p.slug, p.modified || p.date]))

    const paths = [
        ...staticPaths,
        ...services.map((s) => s.slug),
        ...cats.map((c) => `blog/kategori/${c.slug}`),
        ...slugs.map((slug) => `blog/${slug}`),
    ]

    return paths.map((path) => {
        const slug = path.startsWith('blog/') && !path.startsWith('blog/kategori/')
            ? path.slice('blog/'.length)
            : null
        const isPost = slug !== null && postDates.has(slug)
        // Blog is Turkish-only: no `en` alternate (those URLs redirect to TR).
        const isBlog = path === 'blog' || path.startsWith('blog/')
        return {
            url: abs('tr', path),
            lastModified: isPost ? postDates.get(slug!) : new Date(),
            changeFrequency: isPost ? 'monthly' : 'weekly',
            priority: path === '' ? 1 : isPost ? 0.6 : 0.8,
            alternates: {
                languages: isBlog
                    ? { tr: abs('tr', path) }
                    : { tr: abs('tr', path), en: abs('en', path) },
            },
        }
    })
}

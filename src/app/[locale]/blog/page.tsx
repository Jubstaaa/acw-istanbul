import type { Metadata } from 'next'

import { getTranslations, setRequestLocale } from 'next-intl/server'

import { BlogIndex } from '@/app/[locale]/blog/_components/blog-index'
import { JsonLd } from '@/components/json-ld/json-ld'
import { type Locale, routing } from '@/i18n/routing'
import {
    getAllPosts,
    getCategoriesWithCounts,
    getFeaturedByCategory,
    getPostsPage,
    getRecentPosts,
    getTagCloud,
} from '@/lib/blog/blog'
import { blogListSchema } from '@/lib/schema'
import { blogAlternates } from '@/lib/seo'

// Rendered on first request, like every page under [locale] (see its layout).
export function generateStaticParams() {
    return []
}

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations({
        locale: routing.defaultLocale,
        namespace: 'blog',
    })
    return {
        alternates: {
            ...blogAlternates('/blog'),
            types: { 'application/rss+xml': '/blog/rss.xml' },
        },
        description: t('subtitle'),
        title: t('title'),
    }
}

export default async function BlogPage({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale: raw } = await params
    const locale = raw as Locale
    setRequestLocale(locale)
    const t = await getTranslations('blog')

    const [
        { posts, totalPages },
        categories,
        recentPosts,
        tags,
        featured,
        allPosts,
    ] = await Promise.all([
        getPostsPage(1),
        getCategoriesWithCounts(),
        getRecentPosts(),
        getTagCloud(),
        getFeaturedByCategory(),
        getAllPosts(),
    ])

    return (
        <>
            <JsonLd data={blogListSchema(locale, posts)} />
            <section className="container mx-auto px-4 pt-8 pb-10 text-center">
                <p className="text-ink-600 text-sm font-bold">
                    {t('subtitle')}
                </p>
            </section>
            <section className="container mx-auto px-4 pb-14">
                <BlogIndex
                    categories={categories}
                    featured={featured}
                    page={1}
                    posts={posts}
                    recentPosts={recentPosts}
                    tags={tags}
                    totalPages={totalPages}
                    totalPosts={allPosts.length}
                />
            </section>
        </>
    )
}

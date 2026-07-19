import type { Metadata } from 'next'

import { getTranslations, setRequestLocale } from 'next-intl/server'

import { BlogIndex } from '@/components/blog-index/blog-index'
import { JsonLd } from '@/components/json-ld/json-ld'
import { type Locale, routing } from '@/i18n/routing'
import {
    getAllPosts,
    getCategoriesWithCounts,
    getFeaturedByCategory,
    getPostsPage,
    getRecentPosts,
    getTagCloud,
} from '@/lib/blog'
import { blogListSchema } from '@/lib/schema'
import { blogAlternates } from '@/lib/seo'

export function generateStaticParams() {
    return [{ locale: routing.defaultLocale }]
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
                <p className="text-sm font-bold text-[#333]">
                    {locale === 'en'
                        ? 'This blog is the official publication of ACW İSTANBUL ADVERTISING AGENCY.'
                        : 'Bu Blog, ACW İSTANBUL REKLAM AJANSI Resmi Yayın Organıdır.'}
                </p>
            </section>
            <section className="container mx-auto px-4 pb-14">
                <BlogIndex
                    categories={categories}
                    featured={featured}
                    locale={locale}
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

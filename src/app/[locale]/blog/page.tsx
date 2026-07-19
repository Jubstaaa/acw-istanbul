import type { Metadata } from 'next'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { routing, type Locale } from '@/i18n/routing'
import { blogAlternates } from '@/lib/seo'
import { blogListSchema } from '@/lib/schema'
import {
    getPostsPage,
    getCategoriesWithCounts,
    getRecentPosts,
    getTagCloud,
    getFeaturedByCategory,
    getAllPosts,
} from '@/lib/blog'
import { JsonLd } from '@/components/seo/json-ld'
import { BlogIndex } from '@/components/blog/blog-index'
import { BlogSearch } from '@/components/blog/blog-search'

export function generateStaticParams() {
    return [{ locale: routing.defaultLocale }]
}

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations({ locale: routing.defaultLocale, namespace: 'blog' })
    return {
        title: t('title'),
        description: t('subtitle'),
        alternates: {
            ...blogAlternates('/blog'),
            types: { 'application/rss+xml': '/blog/rss.xml' },
        },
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

    const [{ posts, totalPages }, categories, recentPosts, tags, featured, allPosts] = await Promise.all([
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
            <section className="mx-auto container-x px-4 pt-8 pb-10 text-center">
                <p className="text-sm font-bold text-[#333]">
                    {locale === 'en'
                        ? 'This blog is the official publication of ACW İSTANBUL ADVERTISING AGENCY.'
                        : 'Bu Blog, ACW İSTANBUL REKLAM AJANSI Resmi Yayın Organıdır.'}
                </p>
            </section>
            <section className="mx-auto container-x px-4 pb-14">
                <BlogSearch locale={locale}>
                <BlogIndex
                    posts={posts}
                    featured={featured}
                    categories={categories}
                    recentPosts={recentPosts}
                    tags={tags}
                    locale={locale}
                    page={1}
                    totalPages={totalPages}
                    totalPosts={allPosts.length}
                />
                </BlogSearch>
            </section>
        </>
    )
}

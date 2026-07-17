import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { redirect } from '@/i18n/navigation'
import { routing, type Locale } from '@/i18n/routing'
import { blogAlternates } from '@/lib/seo'
import { blogListSchema } from '@/lib/schema'
import {
    getPostsPage,
    getCategoriesWithCounts,
    getRecentPosts,
    getTagCloud,
    getFeaturedByCategory,
} from '@/lib/blog'
import { JsonLd } from '@/components/seo/json-ld'
import { PageHero } from '@/components/layout/page-hero'
import { BlogIndex } from '@/components/blog/blog-index'

export async function generateStaticParams() {
    const { totalPages } = await getPostsPage(1)
    return Array.from({ length: Math.max(0, totalPages - 1) }, (_, i) => ({
        locale: routing.defaultLocale,
        num: String(i + 2),
    }))
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string; num: string }>
}): Promise<Metadata> {
    const { num } = await params
    const t = await getTranslations({ locale: routing.defaultLocale, namespace: 'blog' })
    return {
        title: `${t('title')} — ${num}`,
        description: t('subtitle'),
        alternates: blogAlternates(`/blog/page/${num}`),
    }
}

export default async function BlogPagePaginated({
    params,
}: {
    params: Promise<{ locale: string; num: string }>
}) {
    const { locale: raw, num } = await params
    const locale = raw as Locale
    const page = Number(num)

    if (!Number.isInteger(page) || String(page) !== num || page < 1) notFound()
    if (page === 1) redirect({ href: '/blog', locale })

    setRequestLocale(locale)
    const t = await getTranslations('blog')
    const [{ posts, totalPages }, categories, recentPosts, tags, featured] = await Promise.all([
        getPostsPage(page),
        getCategoriesWithCounts(),
        getRecentPosts(),
        getTagCloud(),
        getFeaturedByCategory(),
    ])
    if (page > totalPages) notFound()

    return (
        <>
            <JsonLd data={blogListSchema(locale, posts)} />
            <PageHero title={t('title')} description={t('subtitle')} />
            <section className="container-x py-16 md:py-20">
                <BlogIndex
                    posts={posts}
                    featured={featured}
                    categories={categories}
                    recentPosts={recentPosts}
                    tags={tags}
                    locale={locale}
                    page={page}
                    totalPages={totalPages}
                />
            </section>
        </>
    )
}

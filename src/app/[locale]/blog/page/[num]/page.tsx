import type { Metadata } from 'next'

import { notFound } from 'next/navigation'

import { getTranslations, setRequestLocale } from 'next-intl/server'

import { BlogIndex } from '@/components/blog-index/blog-index'
import { JsonLd } from '@/components/json-ld/json-ld'
import { redirect } from '@/i18n/navigation'
import { type Locale, routing } from '@/i18n/routing'
import {
    getAllPosts,
    getCategoriesWithCounts,
    getPostsPage,
    getRecentPosts,
    getTagCloud,
} from '@/lib/blog'
import { blogListSchema } from '@/lib/schema'
import { blogAlternates } from '@/lib/seo'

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
    const t = await getTranslations({
        locale: routing.defaultLocale,
        namespace: 'blog',
    })
    return {
        alternates: blogAlternates(`/blog/page/${num}`),
        description: t('subtitle'),
        title: `${t('title')} — ${num}`,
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
    const [{ posts, totalPages }, categories, recentPosts, tags, allPosts] =
        await Promise.all([
            getPostsPage(page),
            getCategoriesWithCounts(),
            getRecentPosts(),
            getTagCloud(),
            getAllPosts(),
        ])
    if (page > totalPages) notFound()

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
                    featured={[]}
                    locale={locale}
                    page={page}
                    posts={posts}
                    recentPosts={recentPosts}
                    showBanner={false}
                    tags={tags}
                    totalPages={totalPages}
                    totalPosts={allPosts.length}
                />
            </section>
        </>
    )
}

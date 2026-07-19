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
    getAllPosts,
} from '@/lib/blog'
import { JsonLd } from '@/components/seo/json-ld'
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
    const [{ posts, totalPages }, categories, recentPosts, tags, allPosts] = await Promise.all([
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
            <section className="mx-auto container-x px-4 pt-8 pb-10 text-center">
                <p className="text-sm font-bold text-[#333]">
                    {locale === 'en'
                        ? 'This blog is the official publication of ACW İSTANBUL ADVERTISING AGENCY.'
                        : 'Bu Blog, ACW İSTANBUL REKLAM AJANSI Resmi Yayın Organıdır.'}
                </p>
            </section>
            <section className="mx-auto container-x px-4 pb-14">
                <BlogIndex
                    posts={posts}
                    featured={[]}
                    categories={categories}
                    recentPosts={recentPosts}
                    tags={tags}
                    locale={locale}
                    page={page}
                    totalPages={totalPages}
                    totalPosts={allPosts.length}
                    showBanner={false}
                />
            </section>
        </>
    )
}

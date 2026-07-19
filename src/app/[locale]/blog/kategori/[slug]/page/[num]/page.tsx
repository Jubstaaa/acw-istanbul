import type { Metadata } from 'next'

import { notFound } from 'next/navigation'

import { setRequestLocale } from 'next-intl/server'

import { CategoryIndex } from '@/components/category-index/category-index'
import { JsonLd } from '@/components/json-ld/json-ld'
import { redirect } from '@/i18n/navigation'
import { type Locale, routing } from '@/i18n/routing'
import {
    categoryPageCopy,
    getAllPosts,
    getCategoriesWithCounts,
    getPostsByCategoryPage,
    getRecentPosts,
    getTagCloud,
    POSTS_PER_PAGE,
} from '@/lib/blog'
import { breadcrumbSchema } from '@/lib/schema'
import { blogAlternates } from '@/lib/seo'

export async function generateStaticParams() {
    const categories = await getCategoriesWithCounts()
    const params: { locale: string; num: string; slug: string }[] = []
    for (const cat of categories) {
        const totalPages = Math.max(1, Math.ceil(cat.count / POSTS_PER_PAGE))
        for (let i = 2; i <= totalPages; i++) {
            params.push({
                locale: routing.defaultLocale,
                num: String(i),
                slug: cat.slug,
            })
        }
    }
    return params
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string; num: string; slug: string }>
}): Promise<Metadata> {
    const { num, slug } = await params
    const cat = (await getCategoriesWithCounts()).find(c => c.slug === slug)
    if (!cat) return {}
    return {
        alternates: blogAlternates(`/blog/kategori/${slug}/page/${num}`),
        description:
            cat.description || `${cat.name} kategorisindeki blog yazıları.`,
        title: `${cat.name} Yazıları — ${num}`,
    }
}

export default async function CategoryPagePaginated({
    params,
}: {
    params: Promise<{ locale: string; num: string; slug: string }>
}) {
    const { locale: raw, num, slug } = await params
    const locale = raw as Locale
    const page = Number(num)

    if (!Number.isInteger(page) || String(page) !== num || page < 1) notFound()
    if (page === 1) redirect({ href: `/blog/kategori/${slug}`, locale })

    const cat = (await getCategoriesWithCounts()).find(c => c.slug === slug)
    if (!cat) notFound()
    setRequestLocale(locale)
    const t = categoryPageCopy[locale] ?? categoryPageCopy.tr

    const [{ posts, totalPages }, categories, recentPosts, tags, allPosts] =
        await Promise.all([
            getPostsByCategoryPage(slug, page),
            getCategoriesWithCounts(),
            getRecentPosts(),
            getTagCloud(),
            getAllPosts(),
        ])
    if (page > totalPages) notFound()

    return (
        <>
            <JsonLd
                data={breadcrumbSchema(locale, [
                    { name: locale === 'tr' ? 'Ana Sayfa' : 'Home', path: '/' },
                    { name: 'Blog', path: '/blog' },
                    { name: cat.name, path: `/blog/kategori/${slug}` },
                ])}
            />
            <section className="container mx-auto px-4 pt-8 pb-14 text-center">
                <p className="text-sm font-bold text-[#333]">
                    {locale === 'en'
                        ? 'This blog is the official publication of ACW İSTANBUL ADVERTISING AGENCY.'
                        : 'Bu Blog, ACW İSTANBUL REKLAM AJANSI Resmi Yayın Organıdır.'}
                </p>
                <p className="mt-3 text-sm text-[#666]">
                    {locale === 'en' ? 'Category' : 'Kategori'}:{' '}
                    <b>{cat.name}</b>
                </p>
            </section>
            <section className="container mx-auto px-4 pb-14">
                <CategoryIndex
                    categories={categories}
                    emptyLabel={t.empty}
                    locale={locale}
                    page={page}
                    paginationLabel={t.pagination}
                    posts={posts}
                    recentPosts={recentPosts}
                    slug={slug}
                    tags={tags}
                    totalPages={totalPages}
                    totalPosts={allPosts.length}
                />
            </section>
        </>
    )
}

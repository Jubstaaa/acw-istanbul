import type { Metadata } from 'next'

import { notFound } from 'next/navigation'

import { setRequestLocale } from 'next-intl/server'

import { CategoryIndex } from '@/components/category-index/category-index'
import { JsonLd } from '@/components/json-ld/json-ld'
import { type Locale, routing } from '@/i18n/routing'
import {
    categoryPageCopy,
    getAllPosts,
    getCategoriesWithCounts,
    getPostsByCategoryPage,
    getRecentPosts,
    getTagCloud,
} from '@/lib/blog'
import { breadcrumbSchema } from '@/lib/schema'
import { blogAlternates } from '@/lib/seo'

export async function generateStaticParams() {
    return (await getCategoriesWithCounts()).map(c => ({
        locale: routing.defaultLocale,
        slug: c.slug,
    }))
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
    const { slug } = await params
    const cat = (await getCategoriesWithCounts()).find(c => c.slug === slug)
    if (!cat) return {}
    return {
        alternates: blogAlternates(`/blog/kategori/${slug}`),
        description:
            cat.description || `${cat.name} kategorisindeki blog yazıları.`,
        title: `${cat.name} Yazıları`,
    }
}

export default async function CategoryPage({
    params,
}: {
    params: Promise<{ locale: string; slug: string }>
}) {
    const { locale: raw, slug } = await params
    const locale = raw as Locale
    const cat = (await getCategoriesWithCounts()).find(c => c.slug === slug)
    if (!cat) notFound()
    setRequestLocale(locale)
    const t = categoryPageCopy[locale] ?? categoryPageCopy.tr

    const [{ posts, totalPages }, categories, recentPosts, tags, allPosts] =
        await Promise.all([
            getPostsByCategoryPage(slug, 1),
            getCategoriesWithCounts(),
            getRecentPosts(),
            getTagCloud(),
            getAllPosts(),
        ])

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
                    page={1}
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

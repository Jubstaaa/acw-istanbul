import type { Metadata } from 'next'

import { notFound } from 'next/navigation'

import { getTranslations, setRequestLocale } from 'next-intl/server'

import { CategoryIndex } from '@/app/[locale]/blog/_components/category-index'
import { JsonLd } from '@/components/json-ld/json-ld'
import { redirect } from '@/i18n/navigation'
import { type Locale } from '@/i18n/routing'
import {
    getAllPosts,
    getCategoriesWithCounts,
    getPostsByCategoryPage,
    getRecentPosts,
    getTagCloud,
} from '@/lib/blog/blog'
import { breadcrumbSchema } from '@/lib/schema'
import { blogAlternates } from '@/lib/seo'

// Rendered on first request, like every page under [locale] (see its layout).
export function generateStaticParams() {
    return []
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
    const t = await getTranslations('blog')
    const tCommon = await getTranslations('common')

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
                    { name: tCommon('home'), path: '/' },
                    { name: 'Blog', path: '/blog' },
                    { name: cat.name, path: `/blog/kategori/${slug}` },
                ])}
            />
            <section className="container mx-auto px-4 pt-8 pb-14 text-center">
                <p className="text-ink-600 text-sm font-bold">
                    {t('subtitle')}
                </p>
                <p className="text-ink-400 mt-3 text-sm">
                    {t('category')}: <b>{cat.name}</b>
                </p>
            </section>
            <section className="container mx-auto px-4 pb-14">
                <CategoryIndex
                    categories={categories}
                    page={page}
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

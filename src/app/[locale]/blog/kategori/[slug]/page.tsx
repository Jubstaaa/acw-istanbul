import type { Metadata } from 'next'

import { notFound } from 'next/navigation'

import { getTranslations, setRequestLocale } from 'next-intl/server'

import { CategoryIndex } from '@/app/[locale]/blog/_components/category-index'
import { JsonLd } from '@/components/json-ld/json-ld'
import { type Locale, routing } from '@/i18n/routing'
import {
    getAllPosts,
    getCategoriesWithCounts,
    getPostsByCategoryPage,
    getRecentPosts,
    getTagCloud,
} from '@/lib/blog/blog'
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
    const t = await getTranslations('blog')
    const tCommon = await getTranslations('common')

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
                    page={1}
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

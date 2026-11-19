import type { Metadata } from 'next'

import { notFound } from 'next/navigation'

import { getTranslations, setRequestLocale } from 'next-intl/server'

import { CategoryIndex } from '@/app/[locale]/blog/_components/category-index'
import { JsonLd } from '@/components/json-ld/json-ld'
import { type Locale, routing } from '@/i18n/routing'
import {
    getAllPosts,
    getAllTagSlugs,
    getCategoriesWithCounts,
    getPostsByTagPage,
    getRecentPosts,
    getTagBySlug,
    getTagCloud,
} from '@/lib/blog/blog'
import { breadcrumbSchema } from '@/lib/schema'
import { blogAlternates } from '@/lib/seo'

export async function generateStaticParams() {
    return (await getAllTagSlugs()).map(slug => ({
        locale: routing.defaultLocale,
        slug,
    }))
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
    const { slug } = await params
    const tag = await getTagBySlug(slug)
    if (!tag) return {}
    return {
        alternates: blogAlternates(`/blog/etiket/${slug}`),
        description: `${tag} etiketli blog yazıları.`,
        title: `${tag} Etiketli Yazılar`,
    }
}

export default async function TagPage({
    params,
}: {
    params: Promise<{ locale: string; slug: string }>
}) {
    const { locale: raw, slug } = await params
    const locale = raw as Locale
    const tag = await getTagBySlug(slug)
    if (!tag) notFound()
    setRequestLocale(locale)
    const t = await getTranslations('blog')
    const tCommon = await getTranslations('common')

    const [{ posts, totalPages }, categories, recentPosts, tags, allPosts] =
        await Promise.all([
            getPostsByTagPage(slug, 1),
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
                    { name: `#${tag}`, path: `/blog/etiket/${slug}` },
                ])}
            />
            <section className="container mx-auto px-4 pt-8 pb-10 text-center">
                <p className="text-ink-600 text-sm font-bold">
                    {t('subtitle')}
                </p>
                <p className="text-ink-400 mt-3 text-sm">
                    {t('tag')}: <b>#{tag}</b>
                </p>
            </section>
            <section className="container mx-auto px-4 pb-14">
                <CategoryIndex
                    basePath="/blog/etiket"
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

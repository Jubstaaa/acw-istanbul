import type { Metadata } from 'next'

import { notFound } from 'next/navigation'

import { getTranslations, setRequestLocale } from 'next-intl/server'

import { CategoryIndex } from '@/components/category-index/category-index'
import { JsonLd } from '@/components/json-ld/json-ld'
import { redirect } from '@/i18n/navigation'
import { type Locale } from '@/i18n/routing'
import {
    getAllPosts,
    getCategoriesWithCounts,
    getPostsByTagPage,
    getRecentPosts,
    getTagBySlug,
    getTagCloud,
} from '@/lib/blog'
import { breadcrumbSchema } from '@/lib/schema'
import { blogAlternates } from '@/lib/seo'

// Build aşamasında statik prerender ve DB bağlantı sorunlarını önlemek için dinamik yapıyoruz
export const dynamic = 'force-dynamic'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string; num: string; slug: string }>
}): Promise<Metadata> {
    const { num, slug } = await params
    const tag = await getTagBySlug(slug)
    if (!tag) return {}
    return {
        alternates: blogAlternates(`/blog/etiket/${slug}/page/${num}`),
        description: `${tag} etiketli blog yazıları.`,
        title: `${tag} Etiketli Yazılar — ${num}`,
    }
}

export default async function TagPagePaginated({
    params,
}: {
    params: Promise<{ locale: string; num: string; slug: string }>
}) {
    const { locale: raw, num, slug } = await params
    const locale = raw as Locale
    const page = Number(num)

    if (!Number.isInteger(page) || String(page) !== num || page < 1) notFound()
    if (page === 1) redirect({ href: `/blog/etiket/${slug}`, locale })

    const tag = await getTagBySlug(slug)
    if (!tag) notFound()
    setRequestLocale(locale)
    const t = await getTranslations('blog')
    const tCommon = await getTranslations('common')

    const [{ posts, totalPages }, categories, recentPosts, tags, allPosts] =
        await Promise.all([
            getPostsByTagPage(slug, page),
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

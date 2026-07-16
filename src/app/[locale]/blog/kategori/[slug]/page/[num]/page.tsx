import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { redirect } from '@/i18n/navigation'
import { routing, type Locale } from '@/i18n/routing'
import {
    getCategoriesWithCounts,
    getPostsByCategoryPage,
    getRecentPosts,
    getTagCloud,
    POSTS_PER_PAGE,
} from '@/lib/blog'
import { blogAlternates } from '@/lib/seo'
import { breadcrumbSchema } from '@/lib/schema'
import { JsonLd } from '@/components/seo/json-ld'
import { PageHero } from '@/components/layout/page-hero'
import { CategoryIndex } from '@/components/blog/category-index'

const copy = {
    tr: { empty: 'Bu kategoride henüz yazı yok.', pagination: 'Sayfalandırma' },
    en: { empty: 'No posts in this category yet.', pagination: 'Pagination' },
}

export async function generateStaticParams() {
    const categories = await getCategoriesWithCounts()
    const params: { locale: string; slug: string; num: string }[] = []
    for (const cat of categories) {
        const totalPages = Math.max(1, Math.ceil(cat.count / POSTS_PER_PAGE))
        for (let i = 2; i <= totalPages; i++) {
            params.push({ locale: routing.defaultLocale, slug: cat.slug, num: String(i) })
        }
    }
    return params
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string; slug: string; num: string }>
}): Promise<Metadata> {
    const { slug, num } = await params
    const cat = (await getCategoriesWithCounts()).find((c) => c.slug === slug)
    if (!cat) return {}
    return {
        title: `${cat.name} Yazıları — ${num}`,
        description: cat.description || `${cat.name} kategorisindeki blog yazıları.`,
        alternates: blogAlternates(`/blog/kategori/${slug}/page/${num}`),
    }
}

export default async function CategoryPagePaginated({
    params,
}: {
    params: Promise<{ locale: string; slug: string; num: string }>
}) {
    const { locale: raw, slug, num } = await params
    const locale = raw as Locale
    const page = Number(num)

    if (!Number.isInteger(page) || String(page) !== num || page < 1) notFound()
    if (page === 1) redirect({ href: `/blog/kategori/${slug}`, locale })

    const cat = (await getCategoriesWithCounts()).find((c) => c.slug === slug)
    if (!cat) notFound()
    setRequestLocale(locale)
    const t = copy[locale] ?? copy.tr

    const [{ posts, totalPages, totalDocs }, categories, recentPosts, tags] = await Promise.all([
        getPostsByCategoryPage(slug, page),
        getCategoriesWithCounts(),
        getRecentPosts(),
        getTagCloud(),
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
            <PageHero
                kicker="Blog"
                title={cat.name}
                description={
                    locale === 'tr'
                        ? `${cat.name} kategorisinde ${totalDocs} yazı.`
                        : `${totalDocs} posts in ${cat.name}.`
                }
            />
            <section className="container-x py-16 md:py-20">
                <CategoryIndex
                    slug={slug}
                    posts={posts}
                    categories={categories}
                    recentPosts={recentPosts}
                    tags={tags}
                    locale={locale}
                    page={page}
                    totalPages={totalPages}
                    emptyLabel={t.empty}
                    paginationLabel={t.pagination}
                />
            </section>
        </>
    )
}

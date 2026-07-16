import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { routing, type Locale } from '@/i18n/routing'
import {
    getCategoriesWithCounts,
    getPostsByCategoryPage,
    getRecentPosts,
    getTagCloud,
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
    return (await getCategoriesWithCounts()).map((c) => ({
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
    const cat = (await getCategoriesWithCounts()).find((c) => c.slug === slug)
    if (!cat) return {}
    return {
        title: `${cat.name} Yazıları`,
        description: cat.description || `${cat.name} kategorisindeki blog yazıları.`,
        alternates: blogAlternates(`/blog/kategori/${slug}`),
    }
}

export default async function CategoryPage({
    params,
}: {
    params: Promise<{ locale: string; slug: string }>
}) {
    const { locale: raw, slug } = await params
    const locale = raw as Locale
    const cat = (await getCategoriesWithCounts()).find((c) => c.slug === slug)
    if (!cat) notFound()
    setRequestLocale(locale)
    const t = copy[locale] ?? copy.tr

    const [{ posts, totalPages, totalDocs }, categories, recentPosts, tags] = await Promise.all([
        getPostsByCategoryPage(slug, 1),
        getCategoriesWithCounts(),
        getRecentPosts(),
        getTagCloud(),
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
                    page={1}
                    totalPages={totalPages}
                    emptyLabel={t.empty}
                    paginationLabel={t.pagination}
                />
            </section>
        </>
    )
}

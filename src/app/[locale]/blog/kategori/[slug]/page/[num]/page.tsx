import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { redirect } from '@/i18n/navigation'
import { routing, type Locale } from '@/i18n/routing'
import {
    categoryPageCopy,
    getAllPosts,
    getCategoriesWithCounts,
    getPostsByCategoryPage,
    getRecentPosts,
    getTagCloud,
    POSTS_PER_PAGE,
} from '@/lib/blog'
import { blogAlternates } from '@/lib/seo'
import { breadcrumbSchema } from '@/lib/schema'
import { JsonLd } from '@/components/seo/json-ld'
import { CategoryIndex } from '@/components/blog/category-index'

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
    const t = categoryPageCopy[locale] ?? categoryPageCopy.tr

    const [{ posts, totalPages }, categories, recentPosts, tags, allPosts] = await Promise.all([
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
            <section className="mx-auto container-x px-4 pt-8 pb-14 text-center">
                <p className="text-sm font-bold text-[#333]">
                    {locale === 'en'
                        ? 'This blog is the official publication of ACW İSTANBUL ADVERTISING AGENCY.'
                        : 'Bu Blog, ACW İSTANBUL REKLAM AJANSI Resmi Yayın Organıdır.'}
                </p>
                <p className="mt-3 text-sm text-[#666]">
                    {locale === 'en' ? 'Category' : 'Kategori'}: <b>{cat.name}</b>
                </p>
            </section>
            <section className="mx-auto container-x px-4 pb-14">
                <CategoryIndex
                    slug={slug}
                    posts={posts}
                    categories={categories}
                    recentPosts={recentPosts}
                    tags={tags}
                    locale={locale}
                    page={page}
                    totalPages={totalPages}
                    totalPosts={allPosts.length}
                    emptyLabel={t.empty}
                    paginationLabel={t.pagination}
                />
            </section>
        </>
    )
}

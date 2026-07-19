import type { Metadata } from 'next'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { routing, type Locale } from '@/i18n/routing'
import { blogAlternates } from '@/lib/seo'
import { blogListSchema } from '@/lib/schema'
import {
    getPostsPage,
    getCategoriesWithCounts,
    getRecentPosts,
    getTagCloud,
    POSTS_PER_PAGE,
    getFeaturedByCategory,
    getAllPosts,
    searchPostsList,
} from '@/lib/blog'
import { JsonLd } from '@/components/seo/json-ld'
import { BlogIndex } from '@/components/blog/blog-index'

export function generateStaticParams() {
    return [{ locale: routing.defaultLocale }]
}

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations({ locale: routing.defaultLocale, namespace: 'blog' })
    return {
        title: t('title'),
        description: t('subtitle'),
        alternates: {
            ...blogAlternates('/blog'),
            types: { 'application/rss+xml': '/blog/rss.xml' },
        },
    }
}

export default async function BlogPage({
    params,
    searchParams,
}: {
    params: Promise<{ locale: string }>
    searchParams: Promise<{ s?: string; page?: string }>
}) {
    const { locale: raw } = await params
    const { s, page: pageParam } = await searchParams
    const locale = raw as Locale
    setRequestLocale(locale)
    const query = (s ?? '').trim()
    const searchPage = Math.max(1, Number(pageParam) || 1)

    const [{ posts, totalPages }, categories, recentPosts, tags, featured, allPosts] = await Promise.all([
        getPostsPage(1),
        getCategoriesWithCounts(),
        getRecentPosts(),
        getTagCloud(),
        getFeaturedByCategory(),
        getAllPosts(),
    ])

    const allSearchResults = query ? await searchPostsList(query) : null
    const searchTotalPages = allSearchResults
        ? Math.max(1, Math.ceil(allSearchResults.length / POSTS_PER_PAGE))
        : 1
    const searchResults = allSearchResults
        ? allSearchResults.slice((searchPage - 1) * POSTS_PER_PAGE, searchPage * POSTS_PER_PAGE)
        : null
    const searchHref = (p: number) =>
        p === 1 ? `/blog?s=${encodeURIComponent(query)}` : `/blog/page/${p}?s=${encodeURIComponent(query)}`

    return (
        <>
            <JsonLd data={blogListSchema(locale, posts)} />
            <section className="mx-auto container-x px-4 pt-8 pb-10 text-center">
                <p className="text-sm font-bold text-[#333]">
                    {locale === 'en'
                        ? 'This blog is the official publication of ACW İSTANBUL ADVERTISING AGENCY.'
                        : 'Bu Blog, ACW İSTANBUL REKLAM AJANSI Resmi Yayın Organıdır.'}
                </p>
                {query && (
                    <p className="mt-3 text-sm text-[#666]">
                        {locale === 'en' ? 'Search results for' : 'Arama sonuçları'}: <b>“{query}”</b> (
                        {allSearchResults?.length ?? 0})
                    </p>
                )}
            </section>
            <section className="mx-auto container-x px-4 pb-14">
                <BlogIndex
                    posts={searchResults ?? posts}
                    featured={query ? [] : featured}
                    categories={categories}
                    recentPosts={recentPosts}
                    tags={tags}
                    locale={locale}
                    page={query ? searchPage : 1}
                    totalPages={query ? searchTotalPages : totalPages}
                    totalPosts={allPosts.length}
                    showBanner={!query}
                    hrefFor={query ? searchHref : undefined}
                />
            </section>
        </>
    )
}

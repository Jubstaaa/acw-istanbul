import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { routing, type Locale } from '@/i18n/routing'
import {
    searchPostsList,
    getCategoriesWithCounts,
    getRecentPosts,
    getTagCloud,
    getAllPosts,
    POSTS_PER_PAGE,
} from '@/lib/blog'
import { BlogIndex } from '@/components/blog/blog-index'

export function generateStaticParams() {
    return [{ locale: routing.defaultLocale }]
}

// Search runs server-side but the list pages stay static; this page is the only
// dynamic one and is never indexed. Load is light: searchPostsList reads the
// cached getAllPosts() (no DB per request) and just filters in memory.
export const metadata: Metadata = {
    title: 'Arama',
    robots: { index: false, follow: false },
}

export default async function BlogSearchPage({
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
    const page = Math.max(1, Number(pageParam) || 1)

    const [categories, recentPosts, tags, allPosts] = await Promise.all([
        getCategoriesWithCounts(),
        getRecentPosts(),
        getTagCloud(),
        getAllPosts(),
    ])
    const all = query ? await searchPostsList(query) : []
    const totalPages = Math.max(1, Math.ceil(all.length / POSTS_PER_PAGE))
    const posts = all.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE)
    const hrefFor = (p: number) =>
        p === 1
            ? `/blog/ara?s=${encodeURIComponent(query)}`
            : `/blog/ara?s=${encodeURIComponent(query)}&page=${p}`

    return (
        <>
            <section className="mx-auto container-x px-4 pt-8 pb-10 text-center">
                <p className="text-sm font-bold text-[#333]">
                    {locale === 'en'
                        ? 'This blog is the official publication of ACW İSTANBUL ADVERTISING AGENCY.'
                        : 'Bu Blog, ACW İSTANBUL REKLAM AJANSI Resmi Yayın Organıdır.'}
                </p>
                {query && (
                    <p className="mt-3 text-sm text-[#666]">
                        {locale === 'en' ? 'Search results for' : 'Arama sonuçları'}: <b>“{query}”</b> (
                        {all.length})
                    </p>
                )}
            </section>
            <section className="mx-auto container-x px-4 pb-14">
                {query && all.length === 0 ? (
                    <p className="py-16 text-center text-[#666]">
                        {locale === 'en' ? 'No results found.' : 'Sonuç bulunamadı.'}
                    </p>
                ) : (
                    <BlogIndex
                        posts={posts}
                        featured={[]}
                        categories={categories}
                        recentPosts={recentPosts}
                        tags={tags}
                        locale={locale}
                        page={page}
                        totalPages={totalPages}
                        totalPosts={allPosts.length}
                        showBanner={false}
                        hrefFor={hrefFor}
                    />
                )}
            </section>
        </>
    )
}

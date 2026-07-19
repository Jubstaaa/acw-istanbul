import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { redirect } from '@/i18n/navigation'
import { routing, type Locale } from '@/i18n/routing'
import { blogAlternates } from '@/lib/seo'
import { blogListSchema } from '@/lib/schema'
import {
    getPostsPage,
    getCategoriesWithCounts,
    getRecentPosts,
    getTagCloud,
    getAllPosts,
    searchPostsList,
    POSTS_PER_PAGE,
    type PostMeta,
} from '@/lib/blog'
import { JsonLd } from '@/components/seo/json-ld'
import { BlogIndex } from '@/components/blog/blog-index'

export async function generateStaticParams() {
    const { totalPages } = await getPostsPage(1)
    return Array.from({ length: Math.max(0, totalPages - 1) }, (_, i) => ({
        locale: routing.defaultLocale,
        num: String(i + 2),
    }))
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string; num: string }>
}): Promise<Metadata> {
    const { num } = await params
    const t = await getTranslations({ locale: routing.defaultLocale, namespace: 'blog' })
    return {
        title: `${t('title')} — ${num}`,
        description: t('subtitle'),
        alternates: blogAlternates(`/blog/page/${num}`),
    }
}

export default async function BlogPagePaginated({
    params,
    searchParams,
}: {
    params: Promise<{ locale: string; num: string }>
    searchParams: Promise<{ s?: string }>
}) {
    const { locale: raw, num } = await params
    const { s } = await searchParams
    const locale = raw as Locale
    const page = Number(num)
    const query = (s ?? '').trim()

    if (!Number.isInteger(page) || String(page) !== num || page < 1) notFound()
    if (page === 1) redirect({ href: query ? `/blog?s=${encodeURIComponent(query)}` : '/blog', locale })

    setRequestLocale(locale)
    const [categories, recentPosts, tags, allPosts] = await Promise.all([
        getCategoriesWithCounts(),
        getRecentPosts(),
        getTagCloud(),
        getAllPosts(),
    ])

    // With `?s=`, this route also paginates search results (legacy URL shape:
    // /blog/page/2/?s=test). Otherwise it's the normal paginated list.
    let posts: PostMeta[]
    let totalPages: number
    let hrefFor: ((p: number) => string) | undefined
    let resultCount = 0
    if (query) {
        const all = await searchPostsList(query)
        resultCount = all.length
        totalPages = Math.max(1, Math.ceil(all.length / POSTS_PER_PAGE))
        posts = all.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE)
        hrefFor = (p) =>
            p === 1 ? `/blog?s=${encodeURIComponent(query)}` : `/blog/page/${p}?s=${encodeURIComponent(query)}`
    } else {
        const res = await getPostsPage(page)
        posts = res.posts
        totalPages = res.totalPages
    }
    if (page > totalPages) notFound()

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
                        {locale === 'en' ? 'Search results for' : 'Arama sonuçları'}: <b>“{query}”</b> ({resultCount})
                    </p>
                )}
            </section>
            <section className="mx-auto container-x px-4 pb-14">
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
            </section>
        </>
    )
}

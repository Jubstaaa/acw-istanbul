import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { routing, type Locale } from '@/i18n/routing'
import {
    getCategoriesWithCounts,
    getPostsByCategory,
    getRecentPosts,
    getTagCloud,
    POSTS_PER_PAGE,
} from '@/lib/blog'
import { blogAlternates } from '@/lib/seo'
import { breadcrumbSchema } from '@/lib/schema'
import { cn } from '@/lib/utils'
import { JsonLd } from '@/components/seo/json-ld'
import { PageHero } from '@/components/layout/page-hero'
import { PostCard } from '@/components/blog/post-card'
import { BlogSidebar } from '@/components/blog/blog-sidebar'
import { Reveal } from '@/components/ui/reveal'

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
    searchParams,
}: {
    params: Promise<{ locale: string; slug: string }>
    searchParams: Promise<{ page?: string }>
}) {
    const { locale: raw, slug } = await params
    const { page: pageParam } = await searchParams
    const locale = raw as Locale
    const cat = (await getCategoriesWithCounts()).find((c) => c.slug === slug)
    if (!cat) notFound()
    setRequestLocale(locale)
    const t = copy[locale] ?? copy.tr

    const [allPosts, categories, recentPosts, tags] = await Promise.all([
        getPostsByCategory(slug),
        getCategoriesWithCounts(),
        getRecentPosts(),
        getTagCloud(),
    ])

    const totalPages = Math.max(1, Math.ceil(allPosts.length / POSTS_PER_PAGE))
    let page = Number(pageParam)
    if (!Number.isInteger(page) || page < 1) page = 1
    if (page > totalPages) page = totalPages
    const posts = allPosts.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE)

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
                        ? `${cat.name} kategorisinde ${allPosts.length} yazı.`
                        : `${allPosts.length} posts in ${cat.name}.`
                }
            />
            <section className="container-x py-16 md:py-20">
                <div className="grid grid-cols-1 gap-x-12 gap-y-16 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
                    <div>
                        {posts.length === 0 ? (
                            <p className="text-ink-400 py-16 text-center">{t.empty}</p>
                        ) : (
                            <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
                                {posts.map((post, i) => (
                                    <Reveal key={post.slug} delay={(i % 3) * 0.05} y={16}>
                                        <PostCard post={post} locale={locale} />
                                    </Reveal>
                                ))}
                            </div>
                        )}

                        <CategoryPagination slug={slug} page={page} totalPages={totalPages} label={t.pagination} />
                    </div>

                    <BlogSidebar categories={categories} recentPosts={recentPosts} tags={tags} locale={locale} />
                </div>
            </section>
        </>
    )
}

type PageToken = number | 'dots'

// Same window/ellipsis logic as the main blog list's pagination (blog-index.tsx),
// kept local here since the category archive links to its own query-param pages
// (`?page=N`) rather than the `/blog/page/N` path segment the list uses.
function paginationRange(current: number, total: number, siblingCount = 7): PageToken[] {
    const left = Math.max(current - siblingCount, 1)
    const right = Math.min(current + siblingCount, total)
    const tokens: PageToken[] = []

    if (left > 1) {
        tokens.push(1)
        if (left > 2) tokens.push('dots')
    }
    for (let p = left; p <= right; p++) tokens.push(p)
    if (right < total) {
        if (right < total - 1) tokens.push('dots')
        tokens.push(total)
    }

    return tokens
}

function CategoryPagination({
    slug,
    page,
    totalPages,
    label,
}: {
    slug: string
    page: number
    totalPages: number
    label: string
}) {
    if (totalPages <= 1) return null
    const tokens = paginationRange(page, totalPages)

    return (
        <nav aria-label={label} className="mt-16 flex flex-wrap items-center justify-center gap-2">
            {tokens.map((token, i) =>
                token === 'dots' ? (
                    <span key={`dots-${i}`} className="text-ink-400 px-1.5 text-sm select-none">
                        …
                    </span>
                ) : (
                    <Link
                        key={token}
                        href={
                            token === 1
                                ? `/blog/kategori/${slug}`
                                : `/blog/kategori/${slug}?page=${token}`
                        }
                        aria-current={token === page ? 'page' : undefined}
                        className={cn(
                            'flex size-10 items-center justify-center rounded-full text-sm font-semibold transition-colors',
                            token === page ? 'bg-ink-900 text-white' : 'text-ink-600 hover:bg-ink-900/5'
                        )}
                    >
                        {token}
                    </Link>
                )
            )}
        </nav>
    )
}

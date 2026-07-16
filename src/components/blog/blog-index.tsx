import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import type { Category, PostMeta, TagCount } from '@/lib/blog'
import { cn } from '@/lib/utils'
import { PostCard } from './post-card'
import { BlogSidebar } from './blog-sidebar'
import { Reveal } from '@/components/ui/reveal'

export function BlogIndex({
    posts,
    categories,
    recentPosts,
    tags,
    locale,
    page,
    totalPages,
}: {
    posts: PostMeta[]
    categories: Category[]
    recentPosts: PostMeta[]
    tags: TagCount[]
    locale: Locale
    page: number
    totalPages: number
}) {
    const t = {
        tr: { all: 'Tümü', empty: 'Henüz yazı yok.', pagination: 'Sayfalandırma' },
        en: { all: 'All', empty: 'No posts yet.', pagination: 'Pagination' },
    }[locale]

    return (
        <div className="grid grid-cols-1 gap-x-12 gap-y-16 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
            <div>
                <div className="mb-12 flex flex-wrap gap-2">
                    <Pill active={page === 1} href="/blog">
                        {t.all}
                    </Pill>
                    {categories.map((c) => (
                        <Pill key={c.slug} href={`/blog/kategori/${c.slug}`}>
                            {c.name}
                            <span className="ml-1.5 text-xs opacity-60">{c.count}</span>
                        </Pill>
                    ))}
                </div>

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

                <Pagination page={page} totalPages={totalPages} label={t.pagination} />
            </div>

            <BlogSidebar categories={categories} recentPosts={recentPosts} tags={tags} locale={locale} />
        </div>
    )
}

function Pill({
    active,
    href,
    children,
}: {
    active?: boolean
    href: string
    children: React.ReactNode
}) {
    return (
        <Link
            href={href}
            className={cn(
                'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                active
                    ? 'border-ink-900 bg-ink-900 text-white'
                    : 'border-ink-900/15 text-ink-600 hover:border-ink-900/40 hover:text-ink-900'
            )}
        >
            {children}
        </Link>
    )
}

type PageToken = number | 'dots'

// Matches the old WP theme's paginate_links() window (verified against the live
// site's own markup on pages 1, 2, 8 and the last page 23 of 23): a wide run of
// current ± 7 pages, always anchored by page 1 and the last page, with a single
// `…` filling any gap. No prev/next arrow links — the old theme has none.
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

function pageHref(page: number) {
    return page === 1 ? '/blog' : `/blog/page/${page}`
}

function Pagination({ page, totalPages, label }: { page: number; totalPages: number; label: string }) {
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
                        href={pageHref(token)}
                        aria-current={token === page ? 'page' : undefined}
                        className={cn(
                            'flex size-10 items-center justify-center rounded-full text-sm font-semibold transition-colors',
                            token === page
                                ? 'bg-ink-900 text-white'
                                : 'text-ink-600 hover:bg-ink-900/5'
                        )}
                    >
                        {token}
                    </Link>
                )
            )}
        </nav>
    )
}

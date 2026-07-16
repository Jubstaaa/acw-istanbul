import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import type { Category, PostMeta } from '@/lib/blog'
import { cn } from '@/lib/utils'
import { PostCard } from './post-card'
import { Reveal } from '@/components/ui/reveal'

export function BlogIndex({
    posts,
    categories,
    locale,
    page,
    totalPages,
}: {
    posts: PostMeta[]
    categories: Category[]
    locale: Locale
    page: number
    totalPages: number
}) {
    const t = {
        tr: { all: 'Tümü', empty: 'Henüz yazı yok.', pagination: 'Sayfalandırma' },
        en: { all: 'All', empty: 'No posts yet.', pagination: 'Pagination' },
    }[locale]

    return (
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

function paginationRange(current: number, total: number): PageToken[] {
    const siblingCount = 1
    const totalSlots = siblingCount * 2 + 5

    if (total <= totalSlots) {
        return Array.from({ length: total }, (_, i) => i + 1)
    }

    const left = Math.max(current - siblingCount, 1)
    const right = Math.min(current + siblingCount, total)
    const showLeftDots = left > 2
    const showRightDots = right < total - 1

    if (!showLeftDots && showRightDots) {
        const leftRange = Array.from({ length: 3 + siblingCount * 2 }, (_, i) => i + 1)
        return [...leftRange, 'dots', total]
    }

    if (showLeftDots && !showRightDots) {
        const count = 3 + siblingCount * 2
        const rightRange = Array.from({ length: count }, (_, i) => total - count + i + 1)
        return [1, 'dots', ...rightRange]
    }

    const middleRange = Array.from({ length: right - left + 1 }, (_, i) => left + i)
    return [1, 'dots', ...middleRange, 'dots', total]
}

function pageHref(page: number) {
    return page === 1 ? '/blog' : `/blog/page/${page}`
}

function Pagination({ page, totalPages, label }: { page: number; totalPages: number; label: string }) {
    if (totalPages <= 1) return null
    const tokens = paginationRange(page, totalPages)

    return (
        <nav aria-label={label} className="mt-16 flex flex-wrap items-center justify-center gap-2">
            <PageArrow href={page > 1 ? pageHref(page - 1) : null}>
                <ChevronLeft className="size-4" />
            </PageArrow>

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

            <PageArrow href={page < totalPages ? pageHref(page + 1) : null}>
                <ChevronRight className="size-4" />
            </PageArrow>
        </nav>
    )
}

function PageArrow({ href, children }: { href: string | null; children: React.ReactNode }) {
    if (!href) {
        return (
            <span className="text-ink-300 flex size-10 items-center justify-center rounded-full">
                {children}
            </span>
        )
    }
    return (
        <Link
            href={href}
            className="text-ink-600 hover:bg-ink-900/5 flex size-10 items-center justify-center rounded-full transition-colors"
        >
            {children}
        </Link>
    )
}

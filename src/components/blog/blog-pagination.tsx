import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

type PageToken = number | 'dots'

// Matches the old WP theme's paginate_links() window (verified against the live
// site's own markup on pages 1, 2, 8 and the last page 23 of 23): a wide run of
// current ± 7 pages, always anchored by page 1 and the last page, with a single
// `…` filling any gap. No prev/next arrow links — the old theme has none.
export function paginationRange(current: number, total: number, siblingCount = 7): PageToken[] {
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

// Shared blog pagination nav, used by both the main list (`/blog/page/N`) and
// the category archive (`/blog/kategori/slug/page/N`) — `hrefFor` supplies the
// route scheme so this component stays agnostic of which listing it paginates.
export function BlogPagination({
    page,
    totalPages,
    label,
    hrefFor,
}: {
    page: number
    totalPages: number
    label: string
    hrefFor: (page: number) => string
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
                        href={hrefFor(token)}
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

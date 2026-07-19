import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

import type { BlogPaginationProps } from './blog-pagination.types'

type PageToken = number | 'dots'

// Matches the old WP theme's paginate_links() window (verified against the live
// site's own markup on pages 1, 2, 8 and the last page 23 of 23): a wide run of
// current ± 7 pages, always anchored by page 1 and the last page, with a single
// `…` filling any gap. No prev/next arrow links — the old theme has none.
export function paginationRange(
    current: number,
    total: number,
    siblingCount = 7
): PageToken[] {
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
    hrefFor,
    label,
    page,
    totalPages,
}: BlogPaginationProps) {
    if (totalPages <= 1) return null
    const tokens = paginationRange(page, totalPages)

    return (
        // Legacy .ft-paginate — left-aligned round buttons, yellow current page.
        <nav
            aria-label={label}
            className="mt-10 flex flex-wrap items-center justify-start gap-2.5">
            {tokens.map((token, i) =>
                token === 'dots' ? (
                    <span
                        key={`dots-${i}`}
                        className="px-1.5 text-sm text-[#494949] select-none">
                        …
                    </span>
                ) : (
                    <Link
                        key={token}
                        aria-current={token === page ? 'page' : undefined}
                        href={hrefFor(token)}
                        className={cn(
                            'flex size-10 items-center justify-center rounded-full border text-sm transition-colors',
                            token === page
                                ? 'border-[#ffe900] bg-[#ffe900] text-[#23282d]'
                                : 'border-[#e9e9e93b] bg-[#e9e9e991] text-[#494949] hover:bg-[#ffe900] hover:text-[#23282d]'
                        )}>
                        {token}
                    </Link>
                )
            )}
        </nav>
    )
}

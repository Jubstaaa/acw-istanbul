import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

interface BlogPaginationProps {
    hrefFor: (page: number) => string
    label: string
    page: number
    totalPages: number
}

type PageToken = 'dots' | number

export function BlogPagination({
    hrefFor,
    label,
    page,
    totalPages,
}: BlogPaginationProps) {
    if (totalPages <= 1) return null
    const tokens = paginationRange(page, totalPages)

    return (
        <nav
            aria-label={label}
            className="mt-10 flex flex-wrap items-center justify-start gap-2.5">
            {tokens.map((token, i) =>
                token === 'dots' ? (
                    <span
                        className="text-ink-400 px-1.5 text-sm select-none"
                        key={`dots-${i}`}>
                        …
                    </span>
                ) : (
                    <Link
                        aria-current={token === page ? 'page' : undefined}
                        className={cn(
                            'flex size-10 items-center justify-center rounded-full border text-sm transition-colors',
                            token === page
                                ? 'border-brand bg-brand text-ink-900'
                                : 'border-ink-900/10 bg-ink-50 text-ink-600 hover:bg-brand hover:text-ink-900'
                        )}
                        href={hrefFor(token)}
                        key={token}>
                        {token}
                    </Link>
                )
            )}
        </nav>
    )
}

function paginationRange(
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

'use client'

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { Locale } from '@/i18n/routing'
import type { PostMeta } from '@/lib/blog'
import { cn } from '@/lib/utils'
import { PostCard } from './post-card'

interface Entry extends PostMeta {
    body: string
}

const PER_PAGE = 12

// Blog search is fully client-side: the header (BlogTopbar) search box navigates
// to /blog?s=query; this component reads `?s=` from the URL, lazy-loads the static
// /blog-search-index.json once (cached, revalidated on Payload changes — zero
// per-search server cost), then filters/ranks/paginates in the browser. WP-style
// scoring: title (10) > tags/categories (4) > description/excerpt (3) > body (1);
// every term must land somewhere, most relevant first. When no query, it just
// renders the normal blog list passed as children.
export function BlogSearch({ locale, children }: { locale: Locale; children?: ReactNode }) {
    // Read the query synchronously on the first client render (lazy init), not in
    // an effect — so a ?s= URL shows results immediately instead of flashing the
    // list first. No ?s= → renders children on both server and client (no flash).
    const [active] = useState(() =>
        typeof window === 'undefined'
            ? ''
            : (new URLSearchParams(window.location.search).get('s') ?? '').trim()
    )

    const [index, setIndex] = useState<Entry[] | null>(null)
    const [loading, setLoading] = useState(false)
    const [page, setPage] = useState(1)
    const loadedRef = useRef(false)

    useEffect(() => {
        if (!active || loadedRef.current) return
        loadedRef.current = true
        setLoading(true)
        fetch('/blog-search-index.json')
            .then((r) => r.json())
            .then((data: Entry[]) => setIndex(data))
            .catch(() => setIndex([]))
            .finally(() => setLoading(false))
    }, [active])

    useEffect(() => {
        setPage(1)
    }, [active])

    const results = useMemo(() => {
        const query = active.toLocaleLowerCase('tr')
        if (!query || !index) return []
        const terms = query.split(/\s+/).filter(Boolean)
        return index
            .map((e) => {
                const title = e.title.toLocaleLowerCase('tr')
                const meta = [...(e.tags ?? []), ...(e.categoryNames ?? [])].join(' ').toLocaleLowerCase('tr')
                const desc = `${e.description ?? ''} ${e.excerpt ?? ''}`.toLocaleLowerCase('tr')
                const body = e.body.toLocaleLowerCase('tr')
                let score = 0
                let all = true
                for (const t of terms) {
                    let s = 0
                    if (title.includes(t)) s += 10
                    if (meta.includes(t)) s += 4
                    if (desc.includes(t)) s += 3
                    if (body.includes(t)) s += 1
                    if (s === 0) all = false
                    score += s
                }
                return { e, score, all }
            })
            .filter((r) => r.all)
            .sort((a, b) => b.score - a.score)
            .map((r) => r.e)
    }, [active, index])

    if (!active) return <>{children}</>

    const totalPages = Math.max(1, Math.ceil(results.length / PER_PAGE))
    const pageResults = results.slice((page - 1) * PER_PAGE, page * PER_PAGE)

    return (
        <div>
            <p className="mb-8 text-center text-sm text-[#666]">
                {loading ? (
                    locale === 'en' ? (
                        'Searching…'
                    ) : (
                        'Aranıyor…'
                    )
                ) : (
                    <>
                        {locale === 'en' ? 'Search results for' : 'Arama sonuçları'}: <b>“{active}”</b> (
                        {results.length})
                    </>
                )}
            </p>

            {!loading && results.length > 0 && (
                <>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
                        {pageResults.map((post) => (
                            <PostCard key={post.slug} post={post} locale={locale} />
                        ))}
                    </div>
                    {totalPages > 1 && (
                        <div className="mt-8 flex flex-wrap justify-center gap-2">
                            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((p) => (
                                <button
                                    key={p}
                                    type="button"
                                    onClick={() => {
                                        setPage(p)
                                        window.scrollTo({ top: 0, behavior: 'smooth' })
                                    }}
                                    className={cn(
                                        'grid size-9 place-items-center rounded text-sm transition-colors',
                                        p === page
                                            ? 'bg-[#feec00] font-bold text-[#1a1818]'
                                            : 'bg-[#efefef] text-[#494949] hover:bg-[#feec00] hover:text-[#1a1818]'
                                    )}
                                >
                                    {p}
                                </button>
                            ))}
                        </div>
                    )}
                </>
            )}
        </div>
    )
}

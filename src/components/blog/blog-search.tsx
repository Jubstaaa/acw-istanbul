'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import type { Locale } from '@/i18n/routing'
import type { PostMeta } from '@/lib/blog'
import { cn } from '@/lib/utils'
import { FaIcon } from '@/components/ui/fa-icon'
import { PostCard } from './post-card'

interface Entry extends PostMeta {
    body: string
}

const PER_PAGE = 12

// Fully client-side blog search: lazy-loads the static /blog-search-index.json
// (cached, revalidated on Payload changes) once, then filters/ranks/paginates in
// the browser — zero per-search server cost. Matches WP-style full-text search:
// title (10) > tags/categories (4) > description/excerpt (3) > body (1); every
// term must land somewhere, most relevant first.
export function BlogSearch({ locale, children }: { locale: Locale; children?: React.ReactNode }) {
    const [q, setQ] = useState('')
    const [active, setActive] = useState('')
    const [index, setIndex] = useState<Entry[] | null>(null)
    const [loading, setLoading] = useState(false)
    const [page, setPage] = useState(1)
    const loadedRef = useRef(false)

    const load = () => {
        if (loadedRef.current) return
        loadedRef.current = true
        setLoading(true)
        fetch('/blog-search-index.json')
            .then((r) => r.json())
            .then((data: Entry[]) => setIndex(data))
            .catch(() => setIndex([]))
            .finally(() => setLoading(false))
    }

    const results = useMemo(() => {
        const query = active.trim().toLocaleLowerCase('tr')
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

    useEffect(() => {
        setPage(1)
    }, [active])

    const totalPages = Math.max(1, Math.ceil(results.length / PER_PAGE))
    const pageResults = results.slice((page - 1) * PER_PAGE, page * PER_PAGE)

    const submit = (e: React.FormEvent) => {
        e.preventDefault()
        load()
        setActive(q.trim())
    }

    return (
        <div className="mb-10">
            <form onSubmit={submit} className="mx-auto flex max-w-[520px] items-stretch">
                <input
                    type="search"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    onFocus={load}
                    aria-label={locale === 'en' ? 'Search' : 'Ara'}
                    placeholder={locale === 'en' ? 'Search the blog…' : 'Blogda ara…'}
                    className="w-full rounded-l-[4px] border border-r-0 border-[#e5e5e5] bg-white px-4 py-2.5 text-sm text-[#231f20] outline-none focus:border-[#feec00]"
                />
                <button
                    type="submit"
                    aria-label={locale === 'en' ? 'Search' : 'Ara'}
                    className="grid place-items-center rounded-r-[4px] bg-[#feec00] px-4 text-[#1a1818] transition-colors hover:bg-[#1a1818] hover:text-[#feec00]"
                >
                    <FaIcon icon={faMagnifyingGlass} className="size-4" />
                </button>
            </form>

            {active ? (
                <div className="mt-8">
                    <p className="mb-6 text-center text-sm text-[#666]">
                        {loading
                            ? locale === 'en'
                                ? 'Searching…'
                                : 'Aranıyor…'
                            : (
                                  <>
                                      {locale === 'en' ? 'Search results for' : 'Arama sonuçları'}:{' '}
                                      <b>“{active}”</b> ({results.length})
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
            ) : (
                children
            )}
        </div>
    )
}

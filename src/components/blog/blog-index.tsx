'use client'

import { useMemo, useState } from 'react'
import { useTranslations } from 'next-intl'
import type { Locale } from '@/i18n/routing'
import type { Category, PostMeta } from '@/lib/blog'
import { cn } from '@/lib/utils'
import { PostCard } from './post-card'
import { Reveal } from '@/components/ui/reveal'

export function BlogIndex({
    posts,
    categories,
    locale,
}: {
    posts: PostMeta[]
    categories: Category[]
    locale: Locale
}) {
    const t = useTranslations('blog')
    const [active, setActive] = useState<string | null>(null)

    const filtered = useMemo(
        () => (active ? posts.filter((p) => p.categories.includes(active)) : posts),
        [posts, active]
    )

    return (
        <div>
            <div className="mb-12 flex flex-wrap gap-2">
                <Pill active={active === null} onClick={() => setActive(null)}>
                    {t('allCategories')}
                </Pill>
                {categories.map((c) => (
                    <Pill key={c.slug} active={active === c.slug} onClick={() => setActive(c.slug)}>
                        {c.name}
                        <span className="ml-1.5 text-xs opacity-60">{c.count}</span>
                    </Pill>
                ))}
            </div>

            {filtered.length === 0 ? (
                <p className="text-ink-400 py-16 text-center">{t('empty')}</p>
            ) : (
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                    {filtered.map((post, i) => (
                        <Reveal key={post.slug} delay={(i % 3) * 0.05} y={16}>
                            <PostCard post={post} locale={locale} />
                        </Reveal>
                    ))}
                </div>
            )}
        </div>
    )
}

function Pill({
    active,
    onClick,
    children,
}: {
    active: boolean
    onClick: () => void
    children: React.ReactNode
}) {
    return (
        <button
            onClick={onClick}
            className={cn(
                'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                active
                    ? 'border-ink-900 bg-ink-900 text-white'
                    : 'border-ink-900/15 text-ink-600 hover:border-ink-900/40 hover:text-ink-900'
            )}
        >
            {children}
        </button>
    )
}

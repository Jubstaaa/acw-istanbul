import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import type { Category, PostMeta, TagCount } from '@/lib/blog'
import { cn } from '@/lib/utils'

// Right-hand `#secondary` sidebar from the old WP blog list — three widgets,
// re-expressed in Tailwind (no WP CSS): categories with counts, the 5 latest
// posts (plain title links, no thumbnails/dates — the old `widget_recent_entries`
// has neither), and a tag cloud built from real post tags at a uniform size (the
// old theme's per-frequency inline sizes are overridden to a flat 11px in its CSS).
export function BlogSidebar({
    categories,
    recentPosts,
    tags,
    locale,
    activeSlug,
}: {
    categories: Category[]
    recentPosts: PostMeta[]
    tags: TagCount[]
    locale: Locale
    activeSlug?: string
}) {
    const t = {
        tr: { categories: 'Blog Kategoriler', recent: 'Son Yazılarımız', tags: 'Etiket Bulutu' },
        en: { categories: 'Blog Categories', recent: 'Latest Posts', tags: 'Tag Cloud' },
    }[locale]

    return (
        <aside className="flex flex-col gap-8">
            <Widget title={t.categories}>
                <ul className="divide-ink-900/10 divide-y">
                    {categories.map((c) => (
                        <li key={c.slug}>
                            <Link
                                href={`/blog/kategori/${c.slug}`}
                                className="text-ink-600 hover:text-ink-900 flex items-center justify-between gap-3 py-2.5 text-[13px] font-bold transition-colors"
                            >
                                <span>{c.name}</span>
                                <span
                                    className={cn(
                                        'rounded-full px-2 py-0.5 text-[10px] font-bold text-black',
                                        c.slug === activeSlug ? 'bg-brand' : 'bg-ink-900/10'
                                    )}
                                >
                                    {c.count}
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </Widget>

            <Widget title={t.recent}>
                <ul className="divide-ink-900/10 divide-y">
                    {recentPosts.map((post) => (
                        <li key={post.slug} className="py-2.5 first:pt-0 last:pb-0">
                            <Link
                                href={`/blog/${post.slug}`}
                                className="text-ink-800 hover:text-ink-600 block text-xs leading-normal transition-colors"
                            >
                                {post.title}
                            </Link>
                        </li>
                    ))}
                </ul>
            </Widget>

            {tags.length > 0 && (
                <Widget title={t.tags}>
                    {/* No tag-archive route exists yet, so these are display-only chips
                        (not links) rather than pointing somewhere fake. */}
                    <div className="flex flex-wrap gap-2">
                        {tags.map(({ tag }) => (
                            <span
                                key={tag}
                                className="border-ink-900/10 bg-ink-900/5 text-ink-900 rounded-sm border px-2 py-0.5 text-[11px]"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </Widget>
            )}
        </aside>
    )
}

function Widget({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section className="border-ink-900/10 rounded-2xl border p-6">
            <h2 className="mb-4 flex items-center gap-3">
                <span className="bg-brand h-5 w-1.5 shrink-0 rounded-full" />
                <span className="text-ink-900 text-[14.4px] leading-[1.4] font-bold tracking-[1px] uppercase">{title}</span>
            </h2>
            {children}
        </section>
    )
}

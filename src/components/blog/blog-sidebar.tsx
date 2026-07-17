import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import type { Category, PostMeta, TagCount } from '@/lib/blog'
import { formatDate } from '@/lib/utils'

// Right-hand `#secondary` sidebar from the old WP blog list — three widgets,
// re-expressed in Tailwind (no WP CSS): categories with counts, the 5 latest
// posts, and a frequency-sized tag cloud built from real post tags.
export function BlogSidebar({
    categories,
    recentPosts,
    tags,
    locale,
}: {
    categories: Category[]
    recentPosts: PostMeta[]
    tags: TagCount[]
    locale: Locale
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
                                className="text-ink-600 hover:text-ink-900 flex items-center justify-between gap-3 py-2.5 text-sm font-medium transition-colors"
                            >
                                <span>{c.name}</span>
                                <span className="text-ink-400 text-xs font-semibold">{c.count}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </Widget>

            <Widget title={t.recent}>
                <ul className="divide-ink-900/10 divide-y">
                    {recentPosts.map((post) => (
                        <li key={post.slug} className="py-3 first:pt-0 last:pb-0">
                            <Link href={`/blog/${post.slug}`} className="group flex items-center gap-3">
                                <div className="bg-ink-900 relative size-14 shrink-0 overflow-hidden rounded-lg">
                                    {post.cover ? (
                                        <Image
                                            src={post.cover}
                                            alt=""
                                            fill
                                            sizes="56px"
                                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="font-display text-brand grid h-full place-items-center text-[10px] font-bold">
                                            ACW
                                        </div>
                                    )}
                                </div>
                                <div className="min-w-0">
                                    <p className="text-ink-700 group-hover:text-ink-900 line-clamp-2 text-sm leading-snug font-semibold transition-colors">
                                        {post.title}
                                    </p>
                                    <time dateTime={post.date} className="text-ink-400 mt-1 block text-xs">
                                        {formatDate(post.date, locale)}
                                    </time>
                                </div>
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
                        {tags.map(({ tag, count }) => (
                            <span
                                key={tag}
                                className="bg-paper-200 text-ink-600 rounded-full px-3 py-1 font-medium"
                                style={{ fontSize: tagFontSize(count, tags) }}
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

function tagFontSize(count: number, tags: TagCount[]): string {
    const min = Math.min(...tags.map((t) => t.count))
    const max = Math.max(...tags.map((t) => t.count))
    if (max === min) return '0.8125rem'
    const ratio = (count - min) / (max - min)
    return `${0.75 + ratio * 0.5}rem`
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

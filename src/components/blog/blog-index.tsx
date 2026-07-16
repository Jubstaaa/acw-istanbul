import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import type { Category, PostMeta, TagCount } from '@/lib/blog'
import { cn } from '@/lib/utils'
import { PostCard } from './post-card'
import { BlogSidebar } from './blog-sidebar'
import { BlogPagination } from './blog-pagination'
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

                <BlogPagination page={page} totalPages={totalPages} label={t.pagination} hrefFor={pageHref} />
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

function pageHref(page: number) {
    return page === 1 ? '/blog' : `/blog/page/${page}`
}

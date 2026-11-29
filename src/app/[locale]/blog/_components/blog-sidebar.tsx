import { getTranslations } from 'next-intl/server'

import type { Category, PostMeta, TagCount } from '@/lib/blog/blog.types'

import { Link } from '@/i18n/navigation'
import { slugifyTag } from '@/lib/blog/blog.utils'
import { cn } from '@/lib/utils'

interface BlogSidebarProps {
    activeSlug?: string | undefined
    categories: Category[]
    recentPosts: PostMeta[]
    tags: TagCount[]
    totalPosts?: number | undefined
}

export async function BlogSidebar({
    activeSlug,
    categories,
    recentPosts,
    tags,
    totalPosts,
}: BlogSidebarProps) {
    const t = await getTranslations('blog')

    return (
        <aside className="flex flex-col gap-6">
            <Widget title={t('sidebarCategories')}>
                <ul>
                    <CategoryRow
                        active={!activeSlug}
                        count={totalPosts ?? 0}
                        href="/blog"
                        name={t('general')}
                    />
                    {categories.map(c => (
                        <CategoryRow
                            active={c.slug === activeSlug}
                            count={c.count}
                            href={`/blog/kategori/${c.slug}`}
                            key={c.slug}
                            name={c.name}
                        />
                    ))}
                </ul>
            </Widget>

            <Widget title={t('recent')}>
                <ul className="divide-ink-900/10 divide-y">
                    {recentPosts.map(post => (
                        <li
                            className="py-2.5 first:pt-0 last:pb-0"
                            key={post.slug}>
                            <Link
                                className="text-ink-600 hover:text-ink-900 block text-xs leading-normal transition-colors"
                                href={`/blog/${post.slug}`}>
                                {post.title}
                            </Link>
                        </li>
                    ))}
                </ul>
            </Widget>

            {tags.length > 0 && (
                <Widget title={t('tagCloud')}>
                    <div className="flex flex-wrap gap-1.5">
                        {tags.map(({ tag }) => (
                            <Link
                                className="border-ink-900/10 bg-ink-50 text-ink-700 hover:border-brand hover:bg-brand hover:text-ink-900 rounded-lg border px-2 py-0.5 text-xs transition-colors"
                                href={`/blog/etiket/${slugifyTag(tag)}`}
                                key={tag}>
                                #{tag}
                            </Link>
                        ))}
                    </div>
                </Widget>
            )}
        </aside>
    )
}

function CategoryRow({
    active,
    count,
    href,
    name,
}: {
    active: boolean
    count: number
    href: string
    name: string
}) {
    return (
        <li className="border-ink-900/10 border-b last:border-0">
            <Link
                className="text-ink-800 hover:text-ink-900 flex items-center justify-between gap-3 py-2.5 text-sm transition-colors"
                href={href}>
                <span>{name}</span>
                <span
                    className={cn(
                        'text-ink-900 rounded-full px-2 py-0.5 text-[11px] font-bold',
                        active ? 'bg-brand' : 'bg-ink-100'
                    )}>
                    {count}
                </span>
            </Link>
        </li>
    )
}

function Widget({
    children,
    title,
}: {
    children: React.ReactNode
    title: string
}) {
    return (
        <section className="shadow-ink-900/5 rounded-2xl bg-white p-5 shadow-lg">
            <h2 className="border-brand text-ink-900 mb-4 border-b-[3px] pb-2 text-sm font-bold tracking-[1px] uppercase">
                {title}
            </h2>
            {children}
        </section>
    )
}

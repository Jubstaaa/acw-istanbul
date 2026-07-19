import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { slugifyTag } from '@/lib/blog'
import type { Category, PostMeta, TagCount } from '@/lib/blog'
import { cn } from '@/lib/utils'

// Legacy `#secondary` sidebar — white shadowed boxes, each title underlined by
// a 3px yellow rule. Categories lead with "Genel" (all posts → /blog), then TR
// alphabetical; tag cloud entries are "#"-prefixed pills.
export function BlogSidebar({
    activeSlug,
    categories,
    locale,
    recentPosts,
    tags,
    totalPosts,
}: {
    activeSlug?: string
    categories: Category[]
    locale: Locale
    recentPosts: PostMeta[]
    tags: TagCount[]
    totalPosts?: number
}) {
    const t = {
        en: {
            categories: 'Blog Categories',
            general: 'General',
            recent: 'Latest Posts',
            tags: 'Tag Cloud',
        },
        tr: {
            categories: 'Blog Kategoriler',
            general: 'Genel',
            recent: 'Son Yazılarımız',
            tags: 'Etiket Bulutu',
        },
    }[locale]

    return (
        <aside className="flex flex-col gap-6">
            <Widget title={t.categories}>
                <ul>
                    <CategoryRow
                        active={!activeSlug}
                        count={totalPosts ?? 0}
                        href="/blog"
                        name={t.general}
                    />
                    {categories.map(c => (
                        <CategoryRow
                            key={c.slug}
                            active={c.slug === activeSlug}
                            count={c.count}
                            href={`/blog/kategori/${c.slug}`}
                            name={c.name}
                        />
                    ))}
                </ul>
            </Widget>

            <Widget title={t.recent}>
                <ul className="divide-y divide-[#e9e9e9]">
                    {recentPosts.map(post => (
                        <li
                            key={post.slug}
                            className="py-2.5 first:pt-0 last:pb-0">
                            <Link
                                className="block text-xs leading-normal text-[#333] transition-colors hover:text-[#1a1818]"
                                href={`/blog/${post.slug}`}>
                                {post.title}
                            </Link>
                        </li>
                    ))}
                </ul>
            </Widget>

            {tags.length > 0 && (
                <Widget title={t.tags}>
                    <div className="flex flex-wrap gap-1.5">
                        {tags.map(({ tag }) => (
                            <Link
                                key={tag}
                                className="rounded-[2px] border border-[#e9e9e9] bg-[#c4c4c445] px-2 py-0.5 text-[11px] text-[#270f0f] transition-colors hover:border-[#feec00] hover:bg-[#feec00] hover:text-[#1a1818]"
                                href={`/blog/etiket/${slugifyTag(tag)}`}>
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
        <li className="border-b border-[#e9e9e9] last:border-0">
            <Link
                className="flex items-center justify-between gap-3 py-2.5 text-[13px] text-[#231f20] transition-colors hover:text-[#1a1818]"
                href={href}>
                <span>{name}</span>
                <span
                    className={cn(
                        'rounded-full px-2 py-0.5 text-[10px] font-bold text-[#1a1818]',
                        active ? 'bg-[#ffe900]' : 'bg-[#e9e9e991]'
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
        <section className="bg-white p-5 shadow-[0_0_4px_#c0bfbf]">
            <h2 className="mb-4 border-b-[3px] border-[#ffe900] pb-2 text-[0.9rem] font-bold tracking-[1px] text-[#231f20] uppercase">
                {title}
            </h2>
            {children}
        </section>
    )
}

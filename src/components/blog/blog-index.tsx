import type { Locale } from '@/i18n/routing'
import type { Category, PostMeta, TagCount } from '@/lib/blog'
import { PostCard } from './post-card'
import { FeaturedCarousel } from './featured-carousel'
import { BlogSidebar } from './blog-sidebar'
import { BlogPagination } from './blog-pagination'
import { Reveal } from '@/components/ui/reveal'

export function BlogIndex({
    posts,
    featured,
    categories,
    recentPosts,
    tags,
    locale,
    page,
    totalPages,
}: {
    posts: PostMeta[]
    featured: PostMeta[]
    categories: Category[]
    recentPosts: PostMeta[]
    tags: TagCount[]
    locale: Locale
    page: number
    totalPages: number
}) {
    const t = {
        tr: { empty: 'Henüz yazı yok.', pagination: 'Sayfalandırma' },
        en: { empty: 'No posts yet.', pagination: 'Pagination' },
    }[locale]

    return (
        <div className="grid grid-cols-1 gap-x-12 gap-y-16 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
            <div>
                <FeaturedCarousel posts={featured} locale={locale} />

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

function pageHref(page: number) {
    return page === 1 ? '/blog' : `/blog/page/${page}`
}

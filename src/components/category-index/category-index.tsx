import { BlogPagination } from '@/components/blog-pagination/blog-pagination'
import { BlogSidebar } from '@/components/blog-sidebar/blog-sidebar'
import { PostCard } from '@/components/post-card/post-card'
import { Reveal } from '@/components/ui/reveal'
import type { Locale } from '@/i18n/routing'
import type { Category, PostMeta, TagCount } from '@/lib/blog'

// Shared archive body (posts grid + sidebar + pagination), reused by the
// category AND tag routes (page-1 + `/page/[num]`). `basePath` picks the URL
// prefix — '/blog/kategori' for categories, '/blog/etiket' for tags.
export function CategoryIndex({
    basePath = '/blog/kategori',
    categories,
    emptyLabel,
    locale,
    page,
    paginationLabel,
    posts,
    recentPosts,
    slug,
    tags,
    totalPages,
    totalPosts,
}: {
    basePath?: string
    categories: Category[]
    emptyLabel: string
    locale: Locale
    page: number
    paginationLabel: string
    posts: PostMeta[]
    recentPosts: PostMeta[]
    slug: string
    tags: TagCount[]
    totalPages: number
    totalPosts?: number
}) {
    const pageHref = (p: number) =>
        p === 1 ? `${basePath}/${slug}` : `${basePath}/${slug}/page/${p}`
    return (
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-[minmax(0,1fr)_285px] lg:items-start">
            <div>
                {posts.length === 0 ? (
                    <p className="py-16 text-center text-[#666]">
                        {emptyLabel}
                    </p>
                ) : (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
                        {posts.map((post, i) => (
                            <Reveal
                                key={post.slug}
                                delay={(i % 3) * 0.05}
                                y={16}>
                                <PostCard locale={locale} post={post} />
                            </Reveal>
                        ))}
                    </div>
                )}

                <BlogPagination
                    hrefFor={p => pageHref(p)}
                    label={paginationLabel}
                    page={page}
                    totalPages={totalPages}
                />
            </div>

            <BlogSidebar
                activeSlug={slug}
                categories={categories}
                locale={locale}
                recentPosts={recentPosts}
                tags={tags}
                totalPosts={totalPosts}
            />
        </div>
    )
}

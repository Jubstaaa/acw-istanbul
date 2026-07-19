import type { Locale } from '@/i18n/routing'
import type { Category, PostMeta, TagCount } from '@/lib/blog'
import { PostCard } from './post-card'
import { BlogSidebar } from './blog-sidebar'
import { BlogPagination } from './blog-pagination'
import { Reveal } from '@/components/ui/reveal'

// Shared archive body (posts grid + sidebar + pagination), reused by the
// category AND tag routes (page-1 + `/page/[num]`). `basePath` picks the URL
// prefix — '/blog/kategori' for categories, '/blog/etiket' for tags.
export function CategoryIndex({
    slug,
    basePath = '/blog/kategori',
    posts,
    categories,
    recentPosts,
    tags,
    locale,
    page,
    totalPages,
    totalPosts,
    emptyLabel,
    paginationLabel,
}: {
    slug: string
    basePath?: string
    posts: PostMeta[]
    categories: Category[]
    recentPosts: PostMeta[]
    tags: TagCount[]
    locale: Locale
    page: number
    totalPages: number
    totalPosts?: number
    emptyLabel: string
    paginationLabel: string
}) {
    const pageHref = (p: number) => (p === 1 ? `${basePath}/${slug}` : `${basePath}/${slug}/page/${p}`)
    return (
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-[minmax(0,1fr)_285px] lg:items-start">
            <div>
                {posts.length === 0 ? (
                    <p className="py-16 text-center text-[#666]">{emptyLabel}</p>
                ) : (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
                        {posts.map((post, i) => (
                            <Reveal key={post.slug} delay={(i % 3) * 0.05} y={16}>
                                <PostCard post={post} locale={locale} />
                            </Reveal>
                        ))}
                    </div>
                )}

                <BlogPagination
                    page={page}
                    totalPages={totalPages}
                    label={paginationLabel}
                    hrefFor={(p) => pageHref(p)}
                />
            </div>

            <BlogSidebar
                categories={categories}
                recentPosts={recentPosts}
                tags={tags}
                locale={locale}
                totalPosts={totalPosts}
                activeSlug={slug}
            />
        </div>
    )
}

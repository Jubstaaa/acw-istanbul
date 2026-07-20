import { getTranslations } from 'next-intl/server'

import { BlogPagination } from '@/components/blog-pagination/blog-pagination'
import { BlogSidebar } from '@/components/blog-sidebar/blog-sidebar'
import { PostCard } from '@/components/post-card/post-card'
import { Reveal } from '@/components/ui/reveal'

import type { CategoryIndexProps } from './category-index.types'

export async function CategoryIndex({
    basePath = '/blog/kategori',
    categories,
    page,
    posts,
    recentPosts,
    slug,
    tags,
    totalPages,
    totalPosts,
}: CategoryIndexProps) {
    const t = await getTranslations('blog')
    const isTag = basePath.includes('etiket')
    const pageHref = (p: number) =>
        p === 1 ? `${basePath}/${slug}` : `${basePath}/${slug}/page/${p}`

    return (
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-[minmax(0,1fr)_285px] lg:items-start">
            <div>
                {posts.length === 0 ? (
                    <p className="text-ink-400 py-16 text-center">
                        {isTag ? t('tagEmpty') : t('categoryEmpty')}
                    </p>
                ) : (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
                        {posts.map((post, i) => (
                            <Reveal
                                key={post.slug}
                                delay={(i % 3) * 0.05}
                                y={16}>
                                <PostCard post={post} />
                            </Reveal>
                        ))}
                    </div>
                )}

                <BlogPagination
                    hrefFor={p => pageHref(p)}
                    label={t('pagination')}
                    page={page}
                    totalPages={totalPages}
                />
            </div>

            <BlogSidebar
                activeSlug={slug}
                categories={categories}
                recentPosts={recentPosts}
                tags={tags}
                totalPosts={totalPosts}
            />
        </div>
    )
}

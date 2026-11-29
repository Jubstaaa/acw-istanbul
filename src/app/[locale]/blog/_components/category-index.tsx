import { getTranslations } from 'next-intl/server'

import type { Category, PostMeta, TagCount } from '@/lib/blog/blog.types'

import { BlogPagination } from '@/app/[locale]/blog/_components/blog-pagination'
import { BlogSidebar } from '@/app/[locale]/blog/_components/blog-sidebar'
import { PostCard } from '@/app/[locale]/blog/_components/post-card'
import { Reveal } from '@/components/ui/reveal'

interface CategoryIndexProps {
    basePath?: string
    categories: Category[]
    page: number
    posts: PostMeta[]
    recentPosts: PostMeta[]
    slug: string
    tags: TagCount[]
    totalPages: number
    totalPosts?: number
}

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
                                delay={(i % 3) * 0.05}
                                key={post.slug}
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

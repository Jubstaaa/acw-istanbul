import { getTranslations } from 'next-intl/server'
import Image from 'next/image'

import type { Category, PostMeta, TagCount } from '@/lib/blog/blog.types'

import { BlogPagination } from '@/app/[locale]/blog/_components/blog-pagination'
import { BlogSidebar } from '@/app/[locale]/blog/_components/blog-sidebar'
import { FeaturedCarousel } from '@/app/[locale]/blog/_components/featured-carousel'
import { PostCard } from '@/app/[locale]/blog/_components/post-card'
import { Reveal } from '@/components/ui/reveal'
import { Link } from '@/i18n/navigation'

interface BlogIndexProps {
    activeSlug?: string
    categories: Category[]
    featured: PostMeta[]
    hrefFor?: (page: number) => string
    page: number
    posts: PostMeta[]
    recentPosts: PostMeta[]
    showBanner?: boolean
    tags: TagCount[]
    totalPages: number
    totalPosts?: number
}

export async function BlogIndex({
    activeSlug,
    categories,
    featured,
    hrefFor,
    page,
    posts,
    recentPosts,
    showBanner = true,
    tags,
    totalPages,
    totalPosts,
}: BlogIndexProps) {
    const t = await getTranslations('blog')

    return (
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-[minmax(0,1fr)_285px] lg:items-start">
            <div>
                {featured.length > 0 && <FeaturedCarousel posts={featured} />}

                {posts.length === 0 ? (
                    <p className="text-ink-400 py-16 text-center">
                        {t('empty')}
                    </p>
                ) : (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
                        {posts.slice(0, 6).map((post, i) => (
                            <Reveal
                                delay={(i % 3) * 0.05}
                                key={post.slug}
                                y={16}>
                                <PostCard post={post} />
                            </Reveal>
                        ))}
                    </div>
                )}

                {showBanner && <AcwBanner />}

                {posts.length > 6 && (
                    <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
                        {posts.slice(6).map((post, i) => (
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
                    hrefFor={hrefFor ?? pageHref}
                    label={t('pagination')}
                    page={page}
                    totalPages={totalPages}
                />
            </div>

            <BlogSidebar
                activeSlug={activeSlug}
                categories={categories}
                recentPosts={recentPosts}
                tags={tags}
                totalPosts={totalPosts}
            />
        </div>
    )
}

async function AcwBanner() {
    const t = await getTranslations('blog')

    return (
        <div className="bg-brand relative my-5 overflow-hidden rounded-2xl px-6 py-8 md:px-10">
            <Image
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 -right-4 h-24 w-auto -translate-y-1/2 opacity-[0.05]"
                height={56}
                src="https://acw.fra1.cdn.digitaloceanspaces.com/static/assets/images/cropped-logo-transparent-1.webp"
                width={168}
            />
            <div className="relative flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <p className="text-ink-900 text-lg leading-snug">
                    <b>{t('bannerBrand')}</b> {t('bannerAction')}
                    <br />
                    {t('bannerBody')}
                </p>
                <Link
                    className="border-ink-900/60 text-ink-900 hover:bg-ink-900 hover:text-brand shrink-0 rounded-full border-2 px-5 py-2.5 text-sm font-semibold transition-colors"
                    href="/">
                    {t('homepage')}
                </Link>
            </div>
        </div>
    )
}

function pageHref(page: number) {
    return page === 1 ? '/blog' : `/blog/page/${page}`
}

import type { Metadata } from 'next'

import Image from 'next/image'
import { notFound } from 'next/navigation'

import { getTranslations, setRequestLocale } from 'next-intl/server'

import { BlogSidebar } from '@/app/[locale]/blog/_components/blog-sidebar'
import { PostBody } from '@/app/[locale]/blog/_components/post-body'
import { PostShare } from '@/app/[locale]/blog/_components/post-share'
import { RelatedCarousel } from '@/app/[locale]/blog/_components/related-carousel'
import { JsonLd } from '@/components/json-ld/json-ld'
import { type Locale, routing } from '@/i18n/routing'
import {
    getAllPosts,
    getCategoriesWithCounts,
    getPost,
    getPostSlugs,
    getRecentPosts,
    getRelatedPosts,
    getTagCloud,
} from '@/lib/blog/blog'
import { blogPostingSchema, breadcrumbSchema } from '@/lib/schema'
import { blogAlternates, localizedPath, metaDescription } from '@/lib/seo'
import { siteConfig } from '@/lib/site-config'
import { formatDate } from '@/lib/utils'

export async function generateStaticParams() {
    return (await getPostSlugs()).map(slug => ({
        locale: routing.defaultLocale,
        slug,
    }))
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
    const { slug } = await params
    const post = await getPost(slug)
    if (!post) return {}
    const description = metaDescription(post.description)
    return {
        alternates: blogAlternates(`/blog/${slug}`),
        description,
        openGraph: {
            description,
            images: post.cover ? [post.cover] : undefined,
            locale: 'tr_TR',
            modifiedTime: post.modified,
            publishedTime: post.date,
            siteName: 'ACW İstanbul',
            title: post.title,
            type: 'article',
            url: localizedPath('tr', `/blog/${slug}`),
        },
        title: post.title,
    }
}

export default async function PostPage({
    params,
}: {
    params: Promise<{ locale: string; slug: string }>
}) {
    const { locale: raw, slug } = await params
    const locale = raw as Locale
    const post = await getPost(slug)
    if (!post) notFound()
    setRequestLocale(locale)
    const tCommon = await getTranslations('common')
    const tBlog = await getTranslations('blog')
    const [related, categories, recentPosts, tags, allPosts] =
        await Promise.all([
            getRelatedPosts(slug, 12),
            getCategoriesWithCounts(),
            getRecentPosts(),
            getTagCloud(),
            getAllPosts(),
        ])

    const shareUrl = `${siteConfig.domain}${localizedPath(locale, `/blog/${slug}`)}`

    return (
        <>
            <JsonLd
                data={blogPostingSchema({
                    cover: post.cover,
                    date: post.date,
                    description: post.description,
                    locale,
                    modified: post.modified,
                    slug,
                    title: post.title,
                })}
            />
            <JsonLd
                data={breadcrumbSchema(locale, [
                    { name: tCommon('home'), path: '/' },
                    { name: 'Blog', path: '/blog' },
                    { name: post.title, path: `/blog/${slug}` },
                ])}
            />
            <section className="container mx-auto px-4 pt-8 pb-14">
                <div className="grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-[minmax(0,1fr)_285px] lg:items-start">
                    <article>
                        {post.cover && (
                            <div className="bg-ink-100 relative mt-6 aspect-[2/1] overflow-hidden rounded-2xl">
                                <Image
                                    fill
                                    priority
                                    alt={post.title}
                                    className="object-cover"
                                    sizes="(max-width: 1024px) 100vw, 820px"
                                    src={post.cover}
                                />
                            </div>
                        )}

                        <div className="mt-5 flex items-center gap-3">
                            <span className="bg-brand text-ink-900 rounded-full px-2.5 py-1.5 text-xs font-bold uppercase">
                                {tBlog('review')}
                            </span>
                            <time
                                className="text-ink-400 text-xs"
                                dateTime={post.date}>
                                {formatDate(post.date, locale)}
                            </time>
                        </div>

                        <h1 className="font-display text-ink-900 mt-4 text-2xl leading-tight font-bold">
                            {post.title}
                        </h1>

                        {post.content && (
                            <div className="mt-6">
                                <PostBody content={post.content} />
                            </div>
                        )}

                        {(post.categoryNames.length > 0 ||
                            post.tags.length > 0) && (
                            <div className="mt-10 flex flex-col gap-4">
                                {post.categoryNames.length > 0 && (
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="bg-ink-900 rounded-lg px-3 py-1 text-xs font-semibold text-white uppercase">
                                            {tCommon('categories')}
                                        </span>
                                        {post.categoryNames.map(name => (
                                            <span
                                                key={name}
                                                className="border-ink-900/10 text-ink-600 rounded-lg border px-2 text-sm leading-6">
                                                {name}
                                            </span>
                                        ))}
                                    </div>
                                )}
                                {post.tags.length > 0 && (
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="bg-ink-900 rounded-lg px-3 py-1 text-xs font-semibold text-white uppercase">
                                            {tCommon('tags')}
                                        </span>
                                        {post.tags.map(tag => (
                                            <span
                                                key={tag}
                                                className="border-ink-900/10 text-ink-600 rounded-lg border px-2 text-sm leading-6">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        <hr className="border-brand mt-8 border-0 border-t-2" />

                        <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex items-center gap-4">
                                <Image
                                    alt="ACW İstanbul"
                                    className="size-[50px] rounded-full object-cover"
                                    height={50}
                                    src="https://acw.fra1.cdn.digitaloceanspaces.com/static/assets/images/blog-author.webp"
                                    width={50}
                                />
                                <div>
                                    <div className="text-ink-900 text-sm font-bold uppercase">
                                        ACWİSTANBUL
                                    </div>
                                    <div className="text-ink-400 text-xs">
                                        Copywriter
                                    </div>
                                </div>
                            </div>
                            <PostShare url={shareUrl} />
                        </div>
                    </article>

                    <BlogSidebar
                        categories={categories}
                        recentPosts={recentPosts}
                        tags={tags}
                        totalPosts={allPosts.length}
                    />
                </div>

                {related.length > 0 && <RelatedCarousel posts={related} />}
            </section>
        </>
    )
}

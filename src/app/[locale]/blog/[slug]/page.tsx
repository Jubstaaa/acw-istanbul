import type { Metadata } from 'next'

import Image from 'next/image'
import { notFound } from 'next/navigation'

import { getTranslations, setRequestLocale } from 'next-intl/server'

import { BlogSidebar } from '@/components/blog-sidebar/blog-sidebar'
import { JsonLd } from '@/components/json-ld/json-ld'
import { PostBody } from '@/components/post-body/post-body'
import { PostShare } from '@/components/post-share/post-share'
import { RelatedCarousel } from '@/components/related-carousel/related-carousel'
import { type Locale, routing } from '@/i18n/routing'
import {
    getAllPosts,
    getCategoriesWithCounts,
    getPost,
    getPostSlugs,
    getRecentPosts,
    getRelatedPosts,
    getTagCloud,
} from '@/lib/blog'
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
    const t = await getTranslations('common')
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
                    { name: locale === 'tr' ? 'Ana Sayfa' : 'Home', path: '/' },
                    { name: 'Blog', path: '/blog' },
                    { name: post.title, path: `/blog/${slug}` },
                ])}
            />
            <section className="container mx-auto px-4 pt-8 pb-14">
                <div className="grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-[minmax(0,1fr)_285px] lg:items-start">
                    <article>
                        {post.cover && (
                            <div className="relative mt-6 aspect-[2/1] overflow-hidden bg-[#e9e9e9]">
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
                            <span className="rounded-[15px] bg-[#ffe900] px-2.5 py-1.5 text-xs font-bold text-[#1a1818] uppercase">
                                {locale === 'en' ? 'Review' : 'İnceleme'}
                            </span>
                            <time
                                className="text-xs text-[#666]"
                                dateTime={post.date}>
                                {formatDate(post.date, locale)}
                            </time>
                        </div>

                        <h1 className="font-display mt-4 text-2xl leading-tight font-bold text-[#231f20]">
                            {post.title}
                        </h1>

                        <div className="mt-6">
                            <PostBody content={post.content} />
                        </div>

                        {(post.categoryNames.length > 0 ||
                            post.tags.length > 0) && (
                            <div className="mt-10 flex flex-col gap-4">
                                {post.categoryNames.length > 0 && (
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="bg-[#1d2327] px-3 py-1 text-[11px] font-semibold text-white uppercase">
                                            {t('categories')}
                                        </span>
                                        {post.categoryNames.map(name => (
                                            <span
                                                key={name}
                                                className="border border-[#e9e9e9] px-2 text-[13px] leading-6 text-[#494949]">
                                                {name}
                                            </span>
                                        ))}
                                    </div>
                                )}
                                {post.tags.length > 0 && (
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="bg-[#1d2327] px-3 py-1 text-[11px] font-semibold text-white uppercase">
                                            {t('tags')}
                                        </span>
                                        {post.tags.map(tag => (
                                            <span
                                                key={tag}
                                                className="border border-[#e9e9e9] px-2 text-[13px] leading-6 text-[#494949]">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        <hr className="mt-8 border-0 border-t-2 border-[#ffe900]" />

                        <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex items-center gap-4">
                                <Image
                                    alt="ACW İstanbul"
                                    className="size-[50px] rounded-full object-cover"
                                    height={50}
                                    src="/assets/images/blog-author.jpg"
                                    width={50}
                                />
                                <div>
                                    <div className="text-[13px] font-bold text-[#231f20] uppercase">
                                        ACWİSTANBUL
                                    </div>
                                    <div className="text-xs text-[#666]">
                                        Copywriter
                                    </div>
                                </div>
                            </div>
                            <PostShare locale={locale} url={shareUrl} />
                        </div>
                    </article>

                    <BlogSidebar
                        categories={categories}
                        locale={locale}
                        recentPosts={recentPosts}
                        tags={tags}
                        totalPosts={allPosts.length}
                    />
                </div>

                {related.length > 0 && (
                    <RelatedCarousel
                        locale={locale}
                        posts={related}
                        title={
                            locale === 'en'
                                ? 'Check Out Our Other Articles!'
                                : 'Diğer Makalelerimize Göz Atın!'
                        }
                    />
                )}
            </section>
        </>
    )
}

import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { ArrowLeft } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { routing, type Locale } from '@/i18n/routing'
import {
    getPost,
    getPostSlugs,
    getRelatedPosts,
    getCategoriesWithCounts,
    getRecentPosts,
    getTagCloud,
} from '@/lib/blog'
import { blogAlternates, localizedPath, metaDescription } from '@/lib/seo'
import { blogPostingSchema, breadcrumbSchema } from '@/lib/schema'
import { formatDate } from '@/lib/utils'
import { JsonLd } from '@/components/seo/json-ld'
import { PageHero } from '@/components/layout/page-hero'
import { PostBody } from '@/components/blog/post-body'
import { PostCard } from '@/components/blog/post-card'
import { BlogSidebar } from '@/components/blog/blog-sidebar'
import { CTA } from '@/components/sections/cta'

export async function generateStaticParams() {
    return (await getPostSlugs()).map((slug) => ({ locale: routing.defaultLocale, slug }))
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
        title: post.title,
        description,
        alternates: blogAlternates(`/blog/${slug}`),
        openGraph: {
            type: 'article',
            title: post.title,
            description,
            siteName: 'ACW İstanbul',
            url: localizedPath('tr', `/blog/${slug}`),
            locale: 'tr_TR',
            publishedTime: post.date,
            modifiedTime: post.modified,
            images: post.cover ? [post.cover] : undefined,
        },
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
    const [related, categories, recentPosts, tags] = await Promise.all([
        getRelatedPosts(slug),
        getCategoriesWithCounts(),
        getRecentPosts(),
        getTagCloud(),
    ])

    return (
        <>
            <JsonLd
                data={blogPostingSchema({
                    title: post.title,
                    description: post.description,
                    slug,
                    date: post.date,
                    modified: post.modified,
                    cover: post.cover,
                    locale,
                })}
            />
            <JsonLd
                data={breadcrumbSchema(locale, [
                    { name: locale === 'tr' ? 'Ana Sayfa' : 'Home', path: '/' },
                    { name: 'Blog', path: '/blog' },
                    { name: post.title, path: `/blog/${slug}` },
                ])}
            />
            <PageHero
                title={post.title}
                titleClassName="text-2xl leading-[28.8px] font-bold tracking-normal normal-case md:text-2xl"
            >
                <div className="text-ink-300 mt-6 flex flex-wrap items-center gap-3 text-sm">
                    {post.categoryNames[0] && (
                        <span className="bg-brand text-ink-900 rounded-full px-3 py-1 text-xs font-bold tracking-wide uppercase">
                            {post.categoryNames[0]}
                        </span>
                    )}
                    <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
                    <span className="bg-ink-400 size-1 rounded-full" />
                    <span>
                        {post.readingMinutes} {locale === 'tr' ? 'dk okuma' : 'min read'}
                    </span>
                </div>
            </PageHero>

            <section className="container-x py-16 md:py-20">
                <div className="grid grid-cols-1 gap-x-12 gap-y-16 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
                    <article>
                        <Link
                            href="/blog"
                            className="text-ink-600 hover:text-ink-900 mb-10 inline-flex items-center gap-2 text-sm font-semibold"
                        >
                            <ArrowLeft className="size-4" />
                            {t('backToBlog')}
                        </Link>

                        {post.cover && (
                            <div className="bg-ink-100 relative mb-12 aspect-[16/9] overflow-hidden rounded-2xl">
                                <Image
                                    src={post.cover}
                                    alt={post.title}
                                    fill
                                    priority
                                    sizes="(max-width: 1024px) 100vw, 912px"
                                    className="object-cover"
                                />
                            </div>
                        )}

                        <PostBody content={post.content} />

                        {(post.categoryNames.length > 0 || post.tags.length > 0) && (
                            <div className="border-ink-900/10 mt-12 flex flex-col gap-4 border-t pt-8">
                                {post.categoryNames.length > 0 && (
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="text-ink-400 text-xs font-bold tracking-wider uppercase">
                                            {t('categories')}
                                        </span>
                                        {post.categoryNames.map((name) => (
                                            <span
                                                key={name}
                                                className="bg-ink-900 rounded-full px-3 py-1 text-xs font-semibold text-white"
                                            >
                                                {name}
                                            </span>
                                        ))}
                                    </div>
                                )}
                                {post.tags.length > 0 && (
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="text-ink-400 text-xs font-bold tracking-wider uppercase">
                                            {t('tags')}
                                        </span>
                                        {post.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="bg-paper-200 text-ink-600 rounded-full px-3 py-1 text-xs font-medium"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </article>

                    <BlogSidebar categories={categories} recentPosts={recentPosts} tags={tags} locale={locale} />
                </div>
            </section>

            {related.length > 0 && (
                <section className="container-x pb-8">
                    <h2 className="font-display text-ink-900 mb-10 text-2xl font-bold">
                        {t('relatedPosts')}
                    </h2>
                    <div className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 [scrollbar-width:none] sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
                        {related.map((p) => (
                            <div key={p.slug} className="w-[78vw] shrink-0 snap-start sm:w-auto">
                                <PostCard post={p} locale={locale} />
                            </div>
                        ))}
                    </div>
                </section>
            )}

            <CTA locale={locale} />
        </>
    )
}

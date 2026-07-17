import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { ArrowLeft } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { routing, type Locale } from '@/i18n/routing'
import { ArrowRight } from 'lucide-react'
import {
    getPost,
    getPostSlugs,
    getRelatedPosts,
    getCategoriesWithCounts,
    getRecentPosts,
    getTagCloud,
    getAllPosts,
} from '@/lib/blog'
import { blogAlternates, localizedPath, metaDescription } from '@/lib/seo'
import { blogPostingSchema, breadcrumbSchema } from '@/lib/schema'
import { formatDate } from '@/lib/utils'
import { JsonLd } from '@/components/seo/json-ld'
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
    const [related, categories, recentPosts, tags, allPosts] = await Promise.all([
        getRelatedPosts(slug),
        getCategoriesWithCounts(),
        getRecentPosts(),
        getTagCloud(),
        getAllPosts(),
    ])

    // Adjacent posts (list is sorted newest-first): "previous" = older, "next" = newer.
    const idx = allPosts.findIndex((p) => p.slug === slug)
    const prevPost = idx >= 0 && idx < allPosts.length - 1 ? allPosts[idx + 1] : null
    const nextPost = idx > 0 ? allPosts[idx - 1] : null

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
            <section className="container-x pt-28 pb-16 md:pt-32 md:pb-20">
                <div className="grid grid-cols-1 gap-x-12 gap-y-16 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
                    <article>
                        <Link
                            href="/blog"
                            className="text-ink-600 hover:text-ink-900 mb-8 inline-flex items-center gap-2 text-sm font-semibold"
                        >
                            <ArrowLeft className="size-4" />
                            {t('backToBlog')}
                        </Link>

                        {post.cover && (
                            <div className="bg-ink-100 relative mb-8 aspect-[2/1] overflow-hidden rounded-xl">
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

                        <h1 className="font-display text-ink-900 text-2xl leading-tight font-bold md:text-3xl">
                            {post.title}
                        </h1>
                        <div className="text-ink-500 mt-3 mb-8 text-sm">
                            <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
                        </div>

                        <PostBody content={post.content} />

                        {(post.categoryNames.length > 0 || post.tags.length > 0) && (
                            <div className="border-ink-900/10 mt-12 flex flex-col gap-4 border-t pt-8">
                                {post.categoryNames.length > 0 && (
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="bg-ink-900 rounded-sm px-3 py-1 text-[11px] font-semibold text-white uppercase">
                                            {t('categories')}
                                        </span>
                                        {post.categoryNames.map((name) => (
                                            <span
                                                key={name}
                                                className="border-ink-900/10 bg-ink-900/5 text-ink-600 rounded-sm border px-2 py-0.5 text-[13px]"
                                            >
                                                {name}
                                            </span>
                                        ))}
                                    </div>
                                )}
                                {post.tags.length > 0 && (
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="bg-ink-900 rounded-sm px-3 py-1 text-[11px] font-semibold text-white uppercase">
                                            {t('tags')}
                                        </span>
                                        {post.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="border-ink-900/10 bg-ink-900/5 text-ink-600 rounded-sm border px-2 py-0.5 text-[13px]"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                        <div className="border-ink-900/10 mt-10 flex items-center gap-4 border-t pt-8">
                            <div className="bg-ink-900 text-brand grid size-14 shrink-0 place-items-center rounded-full text-lg font-bold">
                                ACW
                            </div>
                            <div>
                                <div className="text-ink-900 font-semibold">ACW İstanbul</div>
                                <div className="text-ink-500 text-sm">
                                    {locale === 'en' ? 'Content Team' : 'İçerik Ekibi'}
                                </div>
                            </div>
                        </div>

                        {(prevPost || nextPost) && (
                            <nav className="border-ink-900/10 mt-8 flex flex-col gap-6 border-t pt-8 sm:flex-row sm:justify-between">
                                {prevPost ? (
                                    <Link
                                        href={`/blog/${prevPost.slug}`}
                                        className="group flex items-center gap-2 text-sm sm:max-w-[48%]"
                                    >
                                        <ArrowLeft className="size-4 shrink-0" />
                                        <span>
                                            <span className="text-ink-500 block text-xs uppercase">
                                                {locale === 'en' ? 'Previous' : 'Önceki makale'}
                                            </span>
                                            <span className="text-ink-900 group-hover:text-brand line-clamp-2 font-semibold">
                                                {prevPost.title}
                                            </span>
                                        </span>
                                    </Link>
                                ) : (
                                    <span />
                                )}
                                {nextPost ? (
                                    <Link
                                        href={`/blog/${nextPost.slug}`}
                                        className="group flex items-center gap-2 text-right text-sm sm:ml-auto sm:max-w-[48%]"
                                    >
                                        <span>
                                            <span className="text-ink-500 block text-xs uppercase">
                                                {locale === 'en' ? 'Next' : 'Sonraki makale'}
                                            </span>
                                            <span className="text-ink-900 group-hover:text-brand line-clamp-2 font-semibold">
                                                {nextPost.title}
                                            </span>
                                        </span>
                                        <ArrowRight className="size-4 shrink-0" />
                                    </Link>
                                ) : (
                                    <span />
                                )}
                            </nav>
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

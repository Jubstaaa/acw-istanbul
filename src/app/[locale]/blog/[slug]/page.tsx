import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { ArrowLeft } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { routing, type Locale } from '@/i18n/routing'
import { getPost, getPostSlugs, getRelatedPosts } from '@/lib/blog'
import { localizedAlternates, localizedPath, metaDescription } from '@/lib/seo'
import { blogPostingSchema, breadcrumbSchema } from '@/lib/schema'
import { formatDate } from '@/lib/utils'
import { JsonLd } from '@/components/seo/json-ld'
import { PageHero } from '@/components/layout/page-hero'
import { PostBody } from '@/components/blog/post-body'
import { PostCard } from '@/components/blog/post-card'
import { CTA } from '@/components/sections/cta'

export function generateStaticParams() {
    return routing.locales.flatMap((locale) => getPostSlugs().map((slug) => ({ locale, slug })))
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
    const { locale, slug } = await params
    const l = locale as Locale
    const post = getPost(slug)
    if (!post) return {}
    const description = metaDescription(post.description)
    return {
        title: post.title,
        description,
        alternates: localizedAlternates(l, `/blog/${slug}`),
        openGraph: {
            type: 'article',
            title: post.title,
            description,
            siteName: 'ACW İstanbul',
            url: localizedPath(l, `/blog/${slug}`),
            locale: l === 'en' ? 'en_US' : 'tr_TR',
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
    const post = getPost(slug)
    if (!post) notFound()
    setRequestLocale(locale)
    const t = await getTranslations('common')
    const related = getRelatedPosts(slug)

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
            <PageHero kicker={post.categoryNames[0] ?? 'Blog'} title={post.title}>
                <div className="text-ink-300 mt-6 flex items-center gap-3 text-sm">
                    <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
                    <span className="bg-ink-400 size-1 rounded-full" />
                    <span>
                        {post.readingMinutes} {locale === 'tr' ? 'dk okuma' : 'min read'}
                    </span>
                </div>
            </PageHero>

            <article className="container-x mx-auto max-w-3xl py-16 md:py-20">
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
                            sizes="(max-width: 1024px) 100vw, 1024px"
                            className="object-cover"
                        />
                    </div>
                )}

                <PostBody content={post.content} />

                {post.tags.length > 0 && (
                    <div className="border-ink-900/10 mt-12 flex flex-wrap gap-2 border-t pt-8">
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
            </article>

            {related.length > 0 && (
                <section className="container-x pb-8">
                    <h2 className="font-display text-ink-900 mb-10 text-2xl font-bold">
                        {t('relatedPosts')}
                    </h2>
                    <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                        {related.map((p) => (
                            <PostCard key={p.slug} post={p} locale={locale} />
                        ))}
                    </div>
                </section>
            )}

            <CTA locale={locale} />
        </>
    )
}

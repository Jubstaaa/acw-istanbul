import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { routing, type Locale } from '@/i18n/routing'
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
import { siteConfig } from '@/lib/site-config'
import { JsonLd } from '@/components/seo/json-ld'
import { PostBody } from '@/components/blog/post-body'
import { BlogSidebar } from '@/components/blog/blog-sidebar'
import { RelatedCarousel } from '@/components/blog/related-carousel'
import { PostShare } from '@/components/blog/post-share'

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
            <section className="mx-auto max-w-[1140px] px-4 pt-8 pb-14">
                <div className="grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-[minmax(0,1fr)_285px] lg:items-start">
                    <article>
                        {post.cover && (
                            <div className="relative mt-6 aspect-[2/1] overflow-hidden bg-[#e9e9e9]">
                                <Image
                                    src={post.cover}
                                    alt={post.title}
                                    fill
                                    priority
                                    sizes="(max-width: 1024px) 100vw, 820px"
                                    className="object-cover"
                                />
                            </div>
                        )}

                        <div className="mt-5 flex items-center gap-3">
                            <span className="rounded-[15px] bg-[#ffee00] px-2.5 py-1.5 text-xs font-bold text-[#1a1818] uppercase">
                                {locale === 'en' ? 'Review' : 'İnceleme'}
                            </span>
                            <time dateTime={post.date} className="text-xs text-[#666]">
                                {formatDate(post.date, locale)}
                            </time>
                        </div>

                        <h1 className="font-display mt-4 text-2xl leading-tight font-bold text-[#231f20]">
                            {post.title}
                        </h1>

                        <div className="mt-6">
                            <PostBody content={post.content} />
                        </div>

                        {(post.categoryNames.length > 0 || post.tags.length > 0) && (
                            <div className="mt-10 flex flex-col gap-4">
                                {post.categoryNames.length > 0 && (
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="bg-[#1d2327] px-3 py-1 text-[11px] font-semibold text-white uppercase">
                                            {t('categories')}
                                        </span>
                                        {post.categoryNames.map((name) => (
                                            <span
                                                key={name}
                                                className="border border-[#e9e9e9] px-2 leading-6 text-[13px] text-[#494949]"
                                            >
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
                                        {post.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="border border-[#e9e9e9] px-2 leading-6 text-[13px] text-[#494949]"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        <hr className="mt-8 border-0 border-t-2 border-[#ffee00]" />

                        <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex items-center gap-4">
                                <Image
                                    src="/assets/images/blog-author.jpg"
                                    alt="ACW İstanbul"
                                    width={50}
                                    height={50}
                                    className="size-[50px] rounded-full object-cover"
                                />
                                <div>
                                    <div className="text-[13px] font-bold text-[#231f20] uppercase">ACWİSTANBUL</div>
                                    <div className="text-xs text-[#666]">Copywriter</div>
                                </div>
                            </div>
                            <PostShare url={shareUrl} locale={locale} />
                        </div>
                    </article>

                    <BlogSidebar
                        categories={categories}
                        recentPosts={recentPosts}
                        tags={tags}
                        locale={locale}
                        totalPosts={allPosts.length}
                    />
                </div>

                {related.length > 0 && (
                    <RelatedCarousel
                        posts={related}
                        locale={locale}
                        title={locale === 'en' ? 'Check Out Our Other Articles!' : 'Diğer Makalelerimize Göz Atın!'}
                    />
                )}
            </section>
        </>
    )
}

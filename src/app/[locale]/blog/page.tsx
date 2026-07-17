import type { Metadata } from 'next'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { routing, type Locale } from '@/i18n/routing'
import { blogAlternates } from '@/lib/seo'
import { blogListSchema } from '@/lib/schema'
import {
    getPostsPage,
    getCategoriesWithCounts,
    getRecentPosts,
    getTagCloud,
    getFeaturedByCategory,
} from '@/lib/blog'
import { Link } from '@/i18n/navigation'
import { JsonLd } from '@/components/seo/json-ld'
import { BlogIndex } from '@/components/blog/blog-index'

export function generateStaticParams() {
    return [{ locale: routing.defaultLocale }]
}

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations({ locale: routing.defaultLocale, namespace: 'blog' })
    return {
        title: t('title'),
        description: t('subtitle'),
        alternates: {
            ...blogAlternates('/blog'),
            types: { 'application/rss+xml': '/blog/rss.xml' },
        },
    }
}

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale: raw } = await params
    const locale = raw as Locale
    setRequestLocale(locale)
    const [{ posts, totalPages }, categories, recentPosts, tags, featured] = await Promise.all([
        getPostsPage(1),
        getCategoriesWithCounts(),
        getRecentPosts(),
        getTagCloud(),
        getFeaturedByCategory(),
    ])

    return (
        <>
            <JsonLd data={blogListSchema(locale, posts)} />
            <section className="container-x pt-28 pb-6 md:pt-32">
                <nav aria-label="breadcrumb" className="text-ink-500 flex items-center gap-2 text-sm">
                    <Link href="/" className="hover:text-ink-900 transition-colors">
                        {locale === 'en' ? 'Home' : 'Ana Sayfa'}
                    </Link>
                    <span className="text-ink-300">/</span>
                    <span className="text-ink-900 font-semibold">Blog</span>
                </nav>
                <h1 className="font-display text-ink-900 mt-4 max-w-3xl text-xl leading-snug font-bold uppercase md:text-2xl">
                    {locale === 'en'
                        ? 'This blog is the official publication of ACW İSTANBUL ADVERTISING AGENCY.'
                        : 'Bu Blog, ACW İSTANBUL REKLAM AJANSI Resmi Yayın Organıdır.'}
                </h1>
            </section>
            <section className="container-x pb-16 md:pb-20">
                <BlogIndex
                    posts={posts}
                    featured={featured}
                    categories={categories}
                    recentPosts={recentPosts}
                    tags={tags}
                    locale={locale}
                    page={1}
                    totalPages={totalPages}
                />
            </section>
        </>
    )
}

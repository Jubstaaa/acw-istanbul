import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { routing, type Locale } from '@/i18n/routing'
import { getCategoriesWithCounts, getPostsByCategory } from '@/lib/blog'
import { blogAlternates } from '@/lib/seo'
import { breadcrumbSchema } from '@/lib/schema'
import { JsonLd } from '@/components/seo/json-ld'
import { PageHero } from '@/components/layout/page-hero'
import { PostCard } from '@/components/blog/post-card'
import { Reveal } from '@/components/ui/reveal'

export async function generateStaticParams() {
    return (await getCategoriesWithCounts()).map((c) => ({
        locale: routing.defaultLocale,
        slug: c.slug,
    }))
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
    const { slug } = await params
    const cat = (await getCategoriesWithCounts()).find((c) => c.slug === slug)
    if (!cat) return {}
    return {
        title: `${cat.name} Yazıları`,
        description: cat.description || `${cat.name} kategorisindeki blog yazıları.`,
        alternates: blogAlternates(`/blog/kategori/${slug}`),
    }
}

export default async function CategoryPage({
    params,
}: {
    params: Promise<{ locale: string; slug: string }>
}) {
    const { locale: raw, slug } = await params
    const locale = raw as Locale
    const cat = (await getCategoriesWithCounts()).find((c) => c.slug === slug)
    if (!cat) notFound()
    setRequestLocale(locale)
    const posts = await getPostsByCategory(slug)

    return (
        <>
            <JsonLd
                data={breadcrumbSchema(locale, [
                    { name: locale === 'tr' ? 'Ana Sayfa' : 'Home', path: '/' },
                    { name: 'Blog', path: '/blog' },
                    { name: cat.name, path: `/blog/kategori/${slug}` },
                ])}
            />
            <PageHero
                kicker="Blog"
                title={cat.name}
                description={
                    locale === 'tr'
                        ? `${cat.name} kategorisinde ${posts.length} yazı.`
                        : `${posts.length} posts in ${cat.name}.`
                }
            />
            <section className="container-x py-16 md:py-20">
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                    {posts.map((post, i) => (
                        <Reveal key={post.slug} delay={(i % 3) * 0.05} y={16}>
                            <PostCard post={post} locale={locale} />
                        </Reveal>
                    ))}
                </div>
            </section>
        </>
    )
}

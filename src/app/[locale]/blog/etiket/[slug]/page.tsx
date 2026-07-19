import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { routing, type Locale } from '@/i18n/routing'
import {
    getAllPosts,
    getAllTagSlugs,
    getCategoriesWithCounts,
    getPostsByTagPage,
    getRecentPosts,
    getTagBySlug,
    getTagCloud,
    tagPageCopy,
} from '@/lib/blog'
import { blogAlternates } from '@/lib/seo'
import { breadcrumbSchema } from '@/lib/schema'
import { JsonLd } from '@/components/seo/json-ld'
import { CategoryIndex } from '@/components/blog/category-index'

export async function generateStaticParams() {
    return (await getAllTagSlugs()).map((slug) => ({ locale: routing.defaultLocale, slug }))
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
    const { slug } = await params
    const tag = await getTagBySlug(slug)
    if (!tag) return {}
    return {
        title: `${tag} Etiketli Yazılar`,
        description: `${tag} etiketli blog yazıları.`,
        alternates: blogAlternates(`/blog/etiket/${slug}`),
    }
}

export default async function TagPage({
    params,
}: {
    params: Promise<{ locale: string; slug: string }>
}) {
    const { locale: raw, slug } = await params
    const locale = raw as Locale
    const tag = await getTagBySlug(slug)
    if (!tag) notFound()
    setRequestLocale(locale)
    const t = tagPageCopy[locale] ?? tagPageCopy.tr

    const [{ posts, totalPages }, categories, recentPosts, tags, allPosts] = await Promise.all([
        getPostsByTagPage(slug, 1),
        getCategoriesWithCounts(),
        getRecentPosts(),
        getTagCloud(),
        getAllPosts(),
    ])

    return (
        <>
            <JsonLd
                data={breadcrumbSchema(locale, [
                    { name: locale === 'tr' ? 'Ana Sayfa' : 'Home', path: '/' },
                    { name: 'Blog', path: '/blog' },
                    { name: `#${tag}`, path: `/blog/etiket/${slug}` },
                ])}
            />
            <section className="mx-auto container-x px-4 pt-8 pb-10 text-center">
                <p className="text-sm font-bold text-[#333]">
                    {locale === 'en'
                        ? 'This blog is the official publication of ACW İSTANBUL ADVERTISING AGENCY.'
                        : 'Bu Blog, ACW İSTANBUL REKLAM AJANSI Resmi Yayın Organıdır.'}
                </p>
                <p className="mt-3 text-sm text-[#666]">
                    {locale === 'en' ? 'Tag' : 'Etiket'}: <b>#{tag}</b>
                </p>
            </section>
            <section className="mx-auto container-x px-4 pb-14">
                <CategoryIndex
                    slug={slug}
                    basePath="/blog/etiket"
                    posts={posts}
                    categories={categories}
                    recentPosts={recentPosts}
                    tags={tags}
                    locale={locale}
                    page={1}
                    totalPages={totalPages}
                    totalPosts={allPosts.length}
                    emptyLabel={t.empty}
                    paginationLabel={t.pagination}
                />
            </section>
        </>
    )
}

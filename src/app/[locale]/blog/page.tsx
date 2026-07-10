import type { Metadata } from 'next'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { localizedAlternates } from '@/lib/seo'
import { getAllPosts, getCategoriesWithCounts } from '@/lib/blog'
import { PageHero } from '@/components/layout/page-hero'
import { BlogIndex } from '@/components/blog/blog-index'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    const t = await getTranslations({ locale, namespace: 'blog' })
    return {
        title: t('title'),
        description: t('subtitle'),
        alternates: localizedAlternates(locale as Locale, '/blog'),
    }
}

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale: raw } = await params
    const locale = raw as Locale
    setRequestLocale(locale)
    const t = await getTranslations('blog')
    const posts = getAllPosts()
    const categories = getCategoriesWithCounts()

    return (
        <>
            <PageHero kicker="Blog" title={t('title')} description={t('subtitle')} />
            <section className="container-x py-16 md:py-20">
                <BlogIndex posts={posts} categories={categories} locale={locale} />
            </section>
        </>
    )
}

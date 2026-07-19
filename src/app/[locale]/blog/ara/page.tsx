import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { routing, type Locale } from '@/i18n/routing'
import { BlogSearch } from '@/components/blog/blog-search'

export function generateStaticParams() {
    return [{ locale: routing.defaultLocale }]
}

export const metadata: Metadata = {
    title: 'Arama',
    robots: { index: false, follow: false },
}

// Dedicated client-side search page: the blog list pages stay static (indexed),
// while search runs entirely in the browser here against /blog-search-index.json.
// Not indexed. No list on this page → no flash.
export default async function BlogSearchPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale: raw } = await params
    const locale = raw as Locale
    setRequestLocale(locale)
    return (
        <>
            <section className="mx-auto container-x px-4 pt-8 pb-10 text-center">
                <p className="text-sm font-bold text-[#333]">
                    {locale === 'en'
                        ? 'This blog is the official publication of ACW İSTANBUL ADVERTISING AGENCY.'
                        : 'Bu Blog, ACW İSTANBUL REKLAM AJANSI Resmi Yayın Organıdır.'}
                </p>
            </section>
            <section className="mx-auto container-x px-4 pb-14">
                <BlogSearch locale={locale} />
            </section>
        </>
    )
}

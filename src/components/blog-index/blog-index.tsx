import Image from 'next/image'

import { BlogPagination } from '@/components/blog-pagination/blog-pagination'
import { BlogSidebar } from '@/components/blog-sidebar/blog-sidebar'
import { FeaturedCarousel } from '@/components/featured-carousel/featured-carousel'
import { PostCard } from '@/components/post-card/post-card'
import { Reveal } from '@/components/ui/reveal'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'

import type { BlogIndexProps } from './blog-index.types'

export function BlogIndex({
    activeSlug,
    categories,
    featured,
    hrefFor,
    locale,
    page,
    posts,
    recentPosts,
    showBanner = true,
    tags,
    totalPages,
    totalPosts,
}: BlogIndexProps) {
    const t = {
        en: { empty: 'No results found.', pagination: 'Pagination' },
        tr: { empty: 'Sonuç bulunamadı.', pagination: 'Sayfalandırma' },
    }[locale]

    return (
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-[minmax(0,1fr)_285px] lg:items-start">
            <div>
                {featured.length > 0 && (
                    <FeaturedCarousel locale={locale} posts={featured} />
                )}

                {posts.length === 0 ? (
                    <p className="py-16 text-center text-[#666]">{t.empty}</p>
                ) : (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
                        {posts.slice(0, 6).map((post, i) => (
                            <Reveal
                                key={post.slug}
                                delay={(i % 3) * 0.05}
                                y={16}>
                                <PostCard locale={locale} post={post} />
                            </Reveal>
                        ))}
                    </div>
                )}

                {showBanner && <AcwBanner locale={locale} />}

                {posts.length > 6 && (
                    <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
                        {posts.slice(6).map((post, i) => (
                            <Reveal
                                key={post.slug}
                                delay={(i % 3) * 0.05}
                                y={16}>
                                <PostCard locale={locale} post={post} />
                            </Reveal>
                        ))}
                    </div>
                )}

                <BlogPagination
                    hrefFor={hrefFor ?? pageHref}
                    label={t.pagination}
                    page={page}
                    totalPages={totalPages}
                />
            </div>

            <BlogSidebar
                activeSlug={activeSlug}
                categories={categories}
                locale={locale}
                recentPosts={recentPosts}
                tags={tags}
                totalPosts={totalPosts}
            />
        </div>
    )
}

// Legacy full-width yellow banner injected after the second row of cards on the
// blog index — a nudge back to the main site.
function AcwBanner({ locale }: { locale: Locale }) {
    return (
        <div className="relative my-5 overflow-hidden bg-[#ffe900] px-6 py-8 md:px-10">
            <Image
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 -right-4 h-24 w-auto -translate-y-1/2 opacity-[0.05]"
                height={56}
                src="/assets/images/cropped-logo-transparent-1.png"
                width={168}
            />
            <div className="relative flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <p className="text-lg leading-snug text-[#1a1818]">
                    <b>ACW İstanbul&apos;dan</b>{' '}
                    {locale === 'en' ? 'To Get Service' : 'Hizmet Almak İçin'}
                    <br />
                    {locale === 'en'
                        ? 'You can visit our homepage and request a quote.'
                        : 'Ana Sayfamızı Ziyaret Edebilir Ve Teklif Alabilirsiniz.'}
                </p>
                <Link
                    className="shrink-0 rounded-[20px] border-2 border-[#1a181894] px-5 py-2.5 text-sm font-semibold text-[#1a1818] transition-colors hover:bg-[#1a1818] hover:text-[#ffe900]"
                    href="/">
                    {locale === 'en' ? 'Homepage' : 'Ana Sayfa'}
                </Link>
            </div>
        </div>
    )
}

function pageHref(page: number) {
    return page === 1 ? '/blog' : `/blog/page/${page}`
}

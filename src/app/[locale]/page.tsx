import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { getAllPosts } from '@/lib/blog'
import { Hero } from '@/components/sections/hero'
import { ReferenceMarquee } from '@/components/sections/reference-marquee'
import { ServicesGrid } from '@/components/sections/services-grid'
import { Stats } from '@/components/sections/stats'
import { Philosophy } from '@/components/sections/philosophy'
import { CTA } from '@/components/sections/cta'
import { SectionHeading } from '@/components/ui/section-heading'
import { Button } from '@/components/ui/button'
import { PostCard } from '@/components/blog/post-card'
import { Reveal } from '@/components/ui/reveal'

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale: raw } = await params
    const locale = raw as Locale
    setRequestLocale(locale)
    const t = await getTranslations('home')
    const tc = await getTranslations('common')
    const posts = getAllPosts().slice(0, 3)

    return (
        <>
            <Hero />
            <ReferenceMarquee />

            <section className="container-x py-24 md:py-32">
                <SectionHeading
                    kicker={t('servicesKicker')}
                    title={t('servicesTitle')}
                    align="center"
                    className="mb-14"
                />
                <ServicesGrid locale={locale} />
            </section>

            <section className="border-ink-900/10 bg-paper-200/50 border-y py-20">
                <div className="container-x">
                    <Stats />
                </div>
            </section>

            <Philosophy locale={locale} />

            <section className="container-x py-24 md:py-32">
                <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
                    <SectionHeading
                        kicker="Blog"
                        title={locale === 'tr' ? 'Güncel içerikler' : 'Latest insights'}
                    />
                    <Link href="/blog">
                        <Button variant="outline" size="sm">
                            {tc('allPosts')}
                        </Button>
                    </Link>
                </div>
                <div className="grid gap-10 md:grid-cols-3">
                    {posts.map((post, i) => (
                        <Reveal key={post.slug} delay={i * 0.08} y={16}>
                            <PostCard post={post} locale={locale} />
                        </Reveal>
                    ))}
                </div>
            </section>

            <CTA />
        </>
    )
}

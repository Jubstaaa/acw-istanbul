import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { content, pick } from '@/lib/content'
import { PageHero } from '@/components/layout/page-hero'
import { CTA } from '@/components/sections/cta'
import { Reveal } from '@/components/ui/reveal'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    return {
        title: locale === 'en' ? 'Team' : 'Ekip',
        description:
            locale === 'en' ? 'Meet the ACW İstanbul team.' : 'ACW İstanbul ekibiyle tanışın.',
        alternates: { canonical: '/ekip' },
    }
}

function initials(name: string) {
    return name
        .split(/\s+/)
        .slice(0, 2)
        .map((w) => w[0])
        .join('')
        .toUpperCase()
}

export default async function TeamPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale: raw } = await params
    const locale = raw as Locale
    setRequestLocale(locale)
    const team = content.team.filter((m) => m.name)

    return (
        <>
            <PageHero
                kicker={locale === 'tr' ? 'Ekip' : 'Team'}
                title={locale === 'tr' ? 'İşin arkasındaki insanlar' : 'The people behind the work'}
                description={
                    locale === 'tr'
                        ? 'Stratejist, tasarımcı, yazılımcı ve içerik üreticilerinden oluşan uzman ekibimiz.'
                        : 'Our expert team of strategists, designers, developers and content creators.'
                }
            />

            <section className="container-x py-20 md:py-28">
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {team.map((m, i) => (
                        <Reveal key={`${m.name}-${i}`} delay={(i % 3) * 0.06} y={16}>
                            <div className="group border-ink-900/10 hover:border-ink-900/25 flex h-full items-center gap-5 rounded-2xl border bg-white p-6 transition-colors">
                                <div className="bg-ink-900 font-display text-brand group-hover:bg-brand group-hover:text-ink-900 grid size-16 shrink-0 place-items-center rounded-2xl text-xl font-bold transition-colors">
                                    {initials(m.name)}
                                </div>
                                <div>
                                    <div className="text-ink-900 text-lg font-bold">{m.name}</div>
                                    <div className="text-ink-600 text-sm font-medium">
                                        {pick(m.role, locale)}
                                    </div>
                                    {m.code && (
                                        <div className="text-brand-600 mt-1 text-xs font-semibold tracking-wider uppercase">
                                            {m.code}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>

            <CTA />
        </>
    )
}

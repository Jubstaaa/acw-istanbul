import type { Metadata } from 'next'
import Image from 'next/image'
import { setRequestLocale } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { pick } from '@/lib/content'
import teamData from '@/content/team.json'
import { PageHero } from '@/components/layout/page-hero'
import { CTA } from '@/components/sections/cta'
import { Reveal } from '@/components/ui/reveal'

interface TeamMember {
    name: string
    role: { tr: string; en: string }
    code: string
    bio: string
    photo: string | null
}

const team = teamData as TeamMember[]

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    return {
        title: locale === 'en' ? 'Team' : 'Ekip',
        description: locale === 'en' ? 'Meet the ACW İstanbul team.' : 'ACW İstanbul ekibiyle tanışın.',
        alternates: { canonical: '/ekip' },
    }
}

export default async function TeamPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale: raw } = await params
    const locale = raw as Locale
    setRequestLocale(locale)

    return (
        <>
            <PageHero
                kicker={locale === 'tr' ? 'Ekip' : 'Team'}
                title={locale === 'tr' ? 'İşin arkasındaki insanlar' : 'The people behind the work'}
                description={
                    locale === 'tr'
                        ? 'Stratejist, tasarımcı, yazılımcı, içerik üreticileri… ve bir de güvenlik uzmanımız Odin.'
                        : 'Strategists, designers, developers, content creators… and Odin, our security officer.'
                }
            />

            <section className="container-x py-20 md:py-28">
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {team.map((m, i) => (
                        <Reveal key={`${m.name}-${i}`} delay={(i % 3) * 0.05} y={16}>
                            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink-900/10 bg-white transition-all hover:border-ink-900/25 hover:shadow-xl hover:shadow-ink-900/5">
                                <div className="relative aspect-[4/5] overflow-hidden bg-ink-100">
                                    {m.photo ? (
                                        <Image
                                            src={m.photo}
                                            alt={m.name}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="grid h-full place-items-center font-display text-4xl font-bold text-ink-300">
                                            {m.name.charAt(0)}
                                        </div>
                                    )}
                                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/90 to-transparent p-5 pt-16">
                                        <div className="text-lg font-bold text-white">{m.name}</div>
                                        <div className="text-sm font-medium text-brand">{pick(m.role, locale)}</div>
                                    </div>
                                </div>
                                <div className="flex flex-1 flex-col p-5">
                                    {m.code && (
                                        <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-400">
                                            {locale === 'tr' ? 'Kod adı' : 'Codename'}: {m.code}
                                        </div>
                                    )}
                                    <p className="line-clamp-4 text-sm leading-relaxed text-ink-600">{m.bio}</p>
                                </div>
                            </article>
                        </Reveal>
                    ))}
                </div>
            </section>

            <CTA />
        </>
    )
}

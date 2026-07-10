import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { ArrowRight, Check } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { routing, type Locale } from '@/i18n/routing'
import { services, serviceBySlug } from '@/lib/site-config'
import { getServiceContent, pick } from '@/lib/content'
import { localizedAlternates, localizedPath } from '@/lib/seo'
import { breadcrumbSchema, serviceSchema } from '@/lib/schema'
import { JsonLd } from '@/components/seo/json-ld'
import { PageHero } from '@/components/layout/page-hero'
import { ServiceIcon } from '@/components/ui/service-icon'
import { Button } from '@/components/ui/button'
import { CTA } from '@/components/sections/cta'
import { Reveal } from '@/components/ui/reveal'

export function generateStaticParams() {
    return routing.locales.flatMap((locale) => services.map((s) => ({ locale, service: s.slug })))
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string; service: string }>
}): Promise<Metadata> {
    const { locale, service } = await params
    const meta = serviceBySlug(service)
    const c = getServiceContent(service)
    if (!meta) return {}
    const l = locale as Locale
    const title = pick(c?.title, l) || meta.title[l]
    const description = (pick(c?.subtitle, l) || pick(c?.intro, l))
        .replace(/\s+/g, ' ')
        .slice(0, 155)
    return {
        title,
        description,
        alternates: localizedAlternates(l, `/${service}`),
        openGraph: {
            title,
            description,
            siteName: 'ACW İstanbul',
            locale: l === 'en' ? 'en_US' : 'tr_TR',
            url: localizedPath(l, `/${service}`),
        },
    }
}

export default async function ServicePage({
    params,
}: {
    params: Promise<{ locale: string; service: string }>
}) {
    const { locale: raw, service } = await params
    const locale = raw as Locale
    const meta = serviceBySlug(service)
    if (!meta) notFound()
    setRequestLocale(locale)

    const c = getServiceContent(service)
    const title = pick(c?.title, locale) || meta.title[locale]
    const intro = pick(c?.intro, locale)
    const sections = (c?.sections ?? []).filter((s) => s.body?.[locale])
    const features = c?.features?.[locale] ?? []
    const others = services.filter((s) => s.slug !== service)

    return (
        <>
            <JsonLd
                data={serviceSchema(locale, {
                    name: title,
                    description: intro.replace(/\s+/g, ' ').slice(0, 300),
                    slug: service,
                })}
            />
            <JsonLd
                data={breadcrumbSchema(locale, [
                    { name: locale === 'tr' ? 'Ana Sayfa' : 'Home', path: '/' },
                    { name: locale === 'tr' ? 'Neler Yapıyoruz' : 'What We Do', path: '/neler-yapiyoruz' },
                    { name: title, path: `/${service}` },
                ])}
            />
            <PageHero kicker={meta.title[locale]} title={title} description={intro}>
                <div className="mt-8">
                    <Link href="/iletisim">
                        <Button variant="primary" className="group">
                            {locale === 'tr' ? 'Teklif Al' : 'Get a Quote'}
                            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                    </Link>
                </div>
            </PageHero>

            <section className="container-x grid gap-16 py-20 md:py-28 lg:grid-cols-[1fr_20rem]">
                <div>
                    {sections.map((sec, i) => (
                        <Reveal key={i} className="mb-12">
                            {pick(sec.heading, locale) && (
                                <h2 className="display-title font-display text-ink-900 mb-5">
                                    {pick(sec.heading, locale)}
                                </h2>
                            )}
                            <div className="prose-acw whitespace-pre-line">
                                {pick(sec.body, locale)}
                            </div>
                        </Reveal>
                    ))}

                    {features.length > 0 && (
                        <Reveal className="mt-4 grid gap-4 sm:grid-cols-2">
                            {features.map((f, i) => (
                                <div
                                    key={i}
                                    className="border-ink-900/10 flex items-start gap-3 rounded-xl border bg-white p-5"
                                >
                                    <span className="bg-brand text-ink-900 mt-0.5 grid size-6 shrink-0 place-items-center rounded-full">
                                        <Check className="size-4" />
                                    </span>
                                    <span className="text-ink-800 text-[0.95rem] font-medium">
                                        {f}
                                    </span>
                                </div>
                            ))}
                        </Reveal>
                    )}
                </div>

                <aside className="lg:sticky lg:top-28 lg:self-start">
                    <div className="border-ink-900/10 rounded-2xl border bg-white p-6">
                        <h3 className="text-ink-400 text-sm font-semibold tracking-widest uppercase">
                            {locale === 'tr' ? 'Diğer Hizmetler' : 'Other Services'}
                        </h3>
                        <ul className="mt-4 space-y-1">
                            {others.map((s) => (
                                <li key={s.slug}>
                                    <Link
                                        href={`/${s.slug}`}
                                        className="group hover:bg-paper-200 flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors"
                                    >
                                        <span className="bg-ink-900 text-brand grid size-9 place-items-center rounded-lg">
                                            <ServiceIcon name={s.icon} className="size-4" />
                                        </span>
                                        <span className="text-ink-900 text-sm font-medium">
                                            {s.title[locale]}
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </aside>
            </section>

            <CTA locale={locale} />
        </>
    )
}

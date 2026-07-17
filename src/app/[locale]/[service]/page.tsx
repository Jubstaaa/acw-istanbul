import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { Check } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { routing, type Locale } from '@/i18n/routing'
import { services, serviceBySlug } from '@/lib/site-config'
import { getServiceContent, pick } from '@/lib/content'
import { localizedAlternates, localizedPath } from '@/lib/seo'
import { breadcrumbSchema, serviceSchema } from '@/lib/schema'
import { JsonLd } from '@/components/seo/json-ld'
import { PageHero } from '@/components/layout/page-hero'
import { SubpagePanel } from '@/components/layout/subpage-panel'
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

// Some migrated section bodies carry a leftover "@@H@@" marker plus a
// duplicate of the section heading as their first line (a content-migration
// artifact, e.g. bt-hizmetleri). Strip both so we don't render the heading
// twice — this cleans up a broken marker, it doesn't add or alter copy.
function cleanSectionBody(body: string, heading: string) {
    const withoutMarker = body.replace(/^@@H@@\s*/, '')
    const lines = withoutMarker.split('\n')
    if (lines[0]?.trim() === heading.trim()) {
        lines.shift()
        if (lines[0] === '') lines.shift()
    }
    return lines.join('\n').trim()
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
    const tn = await getTranslations('nav')

    const c = getServiceContent(service)
    const title = pick(c?.title, locale) || meta.title[locale]
    const subtitle = pick(c?.subtitle, locale)
    const intro = pick(c?.intro, locale)
    const introParagraphs = intro.split('\n\n').filter(Boolean)
    const sections = (c?.sections ?? []).filter((s) => s.body?.[locale])
    const features = c?.features?.[locale] ?? []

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
            <PageHero title={meta.title[locale]} />

            <SubpagePanel
                beforeCard={
                    <Reveal className="mb-8 flex items-center gap-4 md:mb-10">
                        <span className="bg-brand h-10 w-1.5 shrink-0 rounded-full md:h-14" />
                        <h2 className="text-brand font-display text-2xl font-black uppercase md:text-[40px] md:leading-[48px]">
                            {title}
                        </h2>
                    </Reveal>
                }
            >
                <div className="border-brand mb-6 flex size-14 items-center justify-center rounded-full border-2 bg-white/5 md:size-16">
                    <ServiceIcon name={meta.icon} className="text-brand size-6 md:size-7" />
                </div>

                {subtitle && (
                    <h3 className="mb-6 text-xl leading-snug font-extrabold text-white md:text-[28.8px] md:leading-[37.44px]">
                        {subtitle}
                    </h3>
                )}

                <div className="space-y-5 text-[15px] leading-[1.6] text-white/85 md:text-[17px]">
                    {introParagraphs.map((p, i) => (
                        <p key={i}>{p}</p>
                    ))}
                </div>

                {sections.map((sec, i) => {
                    const heading = pick(sec.heading, locale)
                    const body = cleanSectionBody(pick(sec.body, locale), heading)
                    const paragraphs = body.split('\n\n').filter(Boolean)
                    return (
                        <div key={i} className="mt-10">
                            {heading && (
                                <h3 className="text-brand border-brand/20 mb-5 border-b pb-2.5 text-lg font-bold md:text-xl">
                                    {heading}
                                </h3>
                            )}
                            <div className="space-y-4 text-[15px] leading-[1.6] text-white/85 md:text-[17px]">
                                {paragraphs.map((p, j) => (
                                    <p key={j} className="whitespace-pre-line">
                                        {p}
                                    </p>
                                ))}
                            </div>
                        </div>
                    )
                })}

                {features.length > 0 && (
                    <div className="border-brand/60 bg-brand/5 mt-10 space-y-3 rounded-xl border-l-4 p-5 md:p-6">
                        {features.map((f, i) => (
                            <p key={i} className="flex gap-3 text-[16px] leading-[1.6] text-white/90">
                                <Check className="text-brand mt-1 size-4 shrink-0" />
                                <span>{f}</span>
                            </p>
                        ))}
                    </div>
                )}

                <div className="mt-10 flex justify-center md:mt-12">
                    <Link href="/iletisim">
                        <Button size="lg">{tn('getQuote')}</Button>
                    </Link>
                </div>
            </SubpagePanel>

            <CTA locale={locale} />
        </>
    )
}

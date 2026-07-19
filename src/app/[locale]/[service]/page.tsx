import type { Metadata } from 'next'

import Image from 'next/image'
import { notFound } from 'next/navigation'

import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import {
    faBolt,
    faCamera,
    faCode,
    faPaintbrush,
    faRocket,
    faThumbsUp,
    faUsers,
    faVideo,
} from '@fortawesome/free-solid-svg-icons'
import { setRequestLocale } from 'next-intl/server'

import { PageHero } from '@/components/layout/page-hero'
import { SubpagePanel } from '@/components/layout/subpage-panel'
import { JsonLd } from '@/components/seo/json-ld'
import { FaIcon } from '@/components/ui/fa-icon'
import { MarkedText } from '@/components/ui/marked-text'
import { Link } from '@/i18n/navigation'
import { type Locale, routing } from '@/i18n/routing'
import { getServiceContent, pick } from '@/lib/content'
import { breadcrumbSchema, serviceSchema } from '@/lib/schema'
import { localizedAlternates, localizedPath } from '@/lib/seo'
import { serviceBySlug, services } from '@/lib/site-config'

// Legacy category pictograms (assets/category/*.png on the old site) and the
// per-page yellow list glyphs (old uk-icon-*). bt-hizmetleri uses the old
// site's own bare template: no pictogram, no list glyphs, no CTA button.
const pictoBySlug: Record<string, string> = {
    'grafik-tasarim': '/assets/images/picto01.png',
    'icerik-yonetimi-ve-seo-calismalari': '/assets/images/seo-analizi.png',
    'pr-ve-organizasyon': '/assets/images/picto06.png',
    'reklam-fotografciligi': '/assets/images/picto05.png',
    'sosyal-medya-yonetimi': '/assets/images/picto03.png',
    'tanitim-ve-reklam-filmi': '/assets/images/picto02.png',
    'web-tasarim-ve-e-ticaret-yazilim': '/assets/images/picto04.png',
    'yapay-zeka': '/assets/images/yapay-zeka.png',
}

const listIconBySlug: Record<string, IconDefinition> = {
    'grafik-tasarim': faPaintbrush,
    'icerik-yonetimi-ve-seo-calismalari': faRocket,
    'pr-ve-organizasyon': faUsers,
    'reklam-fotografciligi': faCamera,
    'sosyal-medya-yonetimi': faThumbsUp,
    'tanitim-ve-reklam-filmi': faVideo,
    'web-tasarim-ve-e-ticaret-yazilim': faCode,
    'yapay-zeka': faBolt,
}

export function generateStaticParams() {
    return routing.locales.flatMap(locale =>
        services.map(s => ({ locale, service: s.slug }))
    )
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
        alternates: localizedAlternates(l, `/${service}`),
        description,
        openGraph: {
            description,
            locale: l === 'en' ? 'en_US' : 'tr_TR',
            siteName: 'ACW İstanbul',
            title,
            url: localizedPath(l, `/${service}`),
        },
        title,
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

    const c = getServiceContent(service)
    const title = pick(c?.title, locale) || meta.title[locale]
    const subtitle = pick(c?.subtitle, locale)
    const intro = pick(c?.intro, locale)
    const introParagraphs = intro.split('\n\n').filter(Boolean)
    const sections = (c?.sections ?? []).filter(s => s.body?.[locale])
    const features = c?.features?.[locale] ?? []
    const summary = pick(c?.summary, locale)

    // bt-hizmetleri keeps the old site's own bare "alt-page" template; every
    // other service uses the category template (pictogram, glyph list, CTA).
    const isBt = service === 'bt-hizmetleri'
    const picto = pictoBySlug[service]
    const ListIcon = listIconBySlug[service]
    const bodyClass = isBt
        ? 'text-[15px] leading-[2] text-white/85 md:text-[17.6px]'
        : 'text-[15px] leading-[1.8] font-light text-white/90 md:text-[19px]'

    return (
        <>
            <JsonLd
                data={serviceSchema(locale, {
                    description: intro.replace(/\s+/g, ' ').slice(0, 300),
                    name: title,
                    slug: service,
                })}
            />
            <JsonLd
                data={breadcrumbSchema(locale, [
                    { name: locale === 'tr' ? 'Ana Sayfa' : 'Home', path: '/' },
                    {
                        name:
                            locale === 'tr' ? 'Neler Yapıyoruz' : 'What We Do',
                        path: '/neler-yapiyoruz',
                    },
                    { name: title, path: `/${service}` },
                ])}
            />
            <PageHero title={meta.title[locale]} />

            <SubpagePanel>
                {picto && !isBt && (
                    <Image
                        alt=""
                        aria-hidden="true"
                        className="mb-6 h-auto w-[55px] md:w-[62px]"
                        height={59}
                        src={picto}
                        width={62}
                    />
                )}

                {/* Legacy category h2 — inside the glass card, 32px/800 yellow,
                    original (title-case) casing, no side bar. */}
                <h2 className="text-brand font-display mb-6 text-2xl font-extrabold md:text-[32px] md:leading-[42px]">
                    {title}
                </h2>

                {subtitle && (
                    <h3 className="mb-6 text-xl leading-snug font-extrabold text-white md:text-[28.8px] md:leading-[37.44px]">
                        {subtitle}
                    </h3>
                )}

                <div className={`space-y-5 ${bodyClass}`}>
                    {introParagraphs.map((p, i) => (
                        <p key={i} className="whitespace-pre-line">
                            <MarkedText text={p} />
                        </p>
                    ))}
                </div>

                {sections.map((sec, i) => {
                    const heading = pick(sec.heading, locale)
                    const body = cleanSectionBody(
                        pick(sec.body, locale),
                        heading
                    )
                    const paragraphs = body.split('\n\n').filter(Boolean)
                    return (
                        <div key={i} className={isBt ? 'mt-[45px]' : 'mt-8'}>
                            {heading &&
                                (isBt ? (
                                    // Legacy bt .sub-heading — 25.6px/700 yellow with a faint
                                    // yellow bottom rule.
                                    <h3 className="text-brand mb-5 border-b border-[rgba(255,233,0,0.2)] pb-2.5 text-xl font-bold md:text-[25.6px] md:leading-[33px]">
                                        {heading}
                                    </h3>
                                ) : (
                                    // Legacy category pages: the "heading" is just a yellow
                                    // bold lead line inside the flow — no divider.
                                    <p
                                        className={`text-brand mb-3 font-bold ${bodyClass.replace('font-light', '')}`}>
                                        {heading}
                                    </p>
                                ))}
                            <div className={`space-y-4 ${bodyClass}`}>
                                {paragraphs.map((p, j) => (
                                    <p key={j} className="whitespace-pre-line">
                                        <MarkedText text={p} />
                                    </p>
                                ))}
                            </div>
                        </div>
                    )
                })}

                {features.length > 0 &&
                    (isBt ? (
                        // Legacy bt "Özetle" box — pale yellow wash, 3px yellow left rule.
                        <div className="border-brand mt-10 space-y-3 rounded-[15px] border-l-[3px] bg-[rgba(255,233,0,0.05)] p-5 md:p-6">
                            {features.map((f, i) => (
                                <p key={i} className={bodyClass}>
                                    {i === 0 && (
                                        <strong className="text-brand font-bold">
                                            {locale === 'en'
                                                ? 'In short: '
                                                : 'Özetle: '}
                                        </strong>
                                    )}
                                    {f}
                                </p>
                            ))}
                        </div>
                    ) : (
                        // Legacy category list — bare ul, line-height 2.2, per-page
                        // yellow glyph, yellow bold label up to the first colon.
                        <ul className="mt-8 space-y-1.5 text-[15px] leading-[2.2] text-[#ccc] md:text-[17px]">
                            {features.map((f, i) => {
                                const sep = f.indexOf(':')
                                const label =
                                    sep > 0 ? f.slice(0, sep + 1) : null
                                const rest = sep > 0 ? f.slice(sep + 1) : f
                                return (
                                    <li key={i} className="flex gap-3">
                                        {ListIcon && (
                                            <FaIcon
                                                className="text-brand mt-2 size-4 shrink-0 md:mt-2.5"
                                                icon={ListIcon}
                                            />
                                        )}
                                        <span>
                                            {label && (
                                                <strong className="text-brand font-bold">
                                                    {label}
                                                </strong>
                                            )}
                                            {rest}
                                        </span>
                                    </li>
                                )
                            })}
                        </ul>
                    ))}

                {summary && (
                    // Legacy grafik-tasarim "Özetle" line — italic gray with a yellow
                    // left rule, after the list.
                    <p className="border-brand mt-8 border-l-[3px] pl-[15px] text-[15px] text-[#888] italic md:text-base">
                        {summary}
                    </p>
                )}

                {!isBt && (
                    <div className="mt-[50px]">
                        <Link
                            className="bg-brand text-ink-900 inline-block rounded-[15px] px-[50px] py-[18px] text-lg font-extrabold uppercase shadow-[0_10px_20px_rgba(255,233,0,0.2)] transition-transform hover:scale-105"
                            href="/iletisim">
                            {locale === 'en'
                                ? 'Get a Quote Now'
                                : 'Hemen Teklif Al'}
                        </Link>
                    </div>
                )}
            </SubpagePanel>
        </>
    )
}

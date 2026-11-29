import type { ComponentProps } from 'react'

import { getLocale, getTranslations } from 'next-intl/server'
import Image from 'next/image'
import { notFound } from 'next/navigation'

import type { Locale } from '@/i18n/routing'

import { JsonLd } from '@/components/json-ld/json-ld'
import { PageHero } from '@/components/page-hero'
import { SubpagePanel } from '@/components/subpage-panel'
import { FaIcon } from '@/components/ui/fa-icon'
import { MarkedText } from '@/components/ui/marked-text'
import { serviceBySlug } from '@/content/site-config'
import { Link } from '@/i18n/navigation'
import { getServiceBySlug } from '@/lib/cms/cms'
import { breadcrumbSchema, serviceSchema } from '@/lib/seo/json-ld'
import { listIconByName } from '@/lib/service-icon-map'

const paragraphsOf = (text: string) => text.split('\n\n').filter(Boolean)

interface Section {
    body: string
    heading: string
}

type ServiceContent = NonNullable<Awaited<ReturnType<typeof getServiceBySlug>>>

export async function ServiceView({ service }: { service: string }) {
    const locale = (await getLocale()) as Locale
    const t = await getTranslations()
    const meta = serviceBySlug(service)
    if (!meta) notFound()

    const c = await getServiceBySlug(service, locale)
    const title = c?.title || meta.title[locale]
    const intro = c?.intro ?? ''
    const isBt = service === 'bt-hizmetleri'
    const bodyClass = isBt
        ? 'text-[15px] leading-[2] text-white/85 md:text-[17.6px]'
        : 'text-[15px] leading-[1.8] font-light text-white/90 md:text-[19px]'

    return (
        <>
            <JsonLd
                data={serviceSchema(locale, {
                    description: intro.replaceAll(/\s+/g, ' ').slice(0, 300),
                    name: title,
                    slug: service,
                })}
            />
            <JsonLd
                data={breadcrumbSchema(locale, [
                    { name: t('common.home'), path: '/' },
                    { name: t('nav.whatWeDo'), path: '/neler-yapiyoruz' },
                    { name: title, path: `/${service}` },
                ])}
            />
            <PageHero title={meta.title[locale]} />

            <SubpagePanel>
                <ServiceHeading content={c} isBt={isBt} title={title} />

                <Paragraphs className={`space-y-5 ${bodyClass}`} text={intro} />

                {(c?.sections ?? []).map((sec, i) => (
                    <ServiceSection
                        bodyClass={bodyClass}
                        isBt={isBt}
                        key={i}
                        section={sec}
                    />
                ))}

                <ServiceFeatures
                    bodyClass={bodyClass}
                    content={c}
                    isBt={isBt}
                    label={t('service.inShort')}
                />

                {c?.summary && (
                    <p className="border-brand mt-8 border-l-[3px] pl-[15px] text-[15px] text-[#888] italic md:text-base">
                        {c.summary}
                    </p>
                )}

                {!isBt && (
                    <div className="mt-[50px]">
                        <Link
                            className="bg-brand text-ink-900 inline-block rounded-[15px] px-[50px] py-[18px] text-lg font-extrabold uppercase shadow-[0_10px_20px_rgba(255,233,0,0.2)] transition-transform hover:scale-105"
                            href="/iletisim">
                            {t('service.getQuote')}
                        </Link>
                    </div>
                )}
            </SubpagePanel>
        </>
    )
}

function BtFeatures({
    bodyClass,
    features,
    label,
}: {
    bodyClass: string
    features: string[]
    label: string
}) {
    return (
        <div className="border-brand mt-10 space-y-3 rounded-[15px] border-l-[3px] bg-[rgba(255,233,0,0.05)] p-5 md:p-6">
            {features.map((f, i) => (
                <p className={bodyClass} key={i}>
                    {i === 0 && (
                        <strong className="text-brand font-bold">
                            {label}
                        </strong>
                    )}
                    {f}
                </p>
            ))}
        </div>
    )
}

function cleanSectionBody(body: string, heading: string) {
    const withoutMarker = body.replace(/^@@H@@\s*/, '')
    const lines = withoutMarker.split('\n')
    if (lines[0]?.trim() === heading.trim()) {
        lines.shift()
        if (lines[0] === '') lines.shift()
    }
    return lines.join('\n').trim()
}

function FeatureList({
    features,
    icon,
}: {
    features: string[]
    icon: ComponentProps<typeof FaIcon>['icon'] | undefined
}) {
    return (
        <ul className="mt-8 space-y-1.5 text-[15px] leading-[2.2] text-[#ccc] md:text-[17px]">
            {features.map((f, i) => {
                const sep = f.indexOf(':')
                const label = sep > 0 ? f.slice(0, sep + 1) : null
                const rest = sep > 0 ? f.slice(sep + 1) : f
                return (
                    <li className="flex gap-3" key={i}>
                        {icon && (
                            <FaIcon
                                className="text-brand mt-2 size-4 shrink-0 md:mt-2.5"
                                icon={icon}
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
    )
}

function Paragraphs({ className, text }: { className: string; text: string }) {
    return (
        <div className={className}>
            {paragraphsOf(text).map((p, i) => (
                <p className="whitespace-pre-line" key={i}>
                    <MarkedText text={p} />
                </p>
            ))}
        </div>
    )
}

function ServiceFeatures({
    bodyClass,
    content,
    isBt,
    label,
}: {
    bodyClass: string
    content: null | ServiceContent | undefined
    isBt: boolean
    label: string
}) {
    const features = content?.features ?? []
    if (features.length === 0) return null
    if (isBt)
        return (
            <BtFeatures
                bodyClass={bodyClass}
                features={features}
                label={label}
            />
        )
    const icon = content?.listIcon
        ? listIconByName[content.listIcon]
        : undefined
    return <FeatureList features={features} icon={icon} />
}

function ServiceHeading({
    content,
    isBt,
    title,
}: {
    content: null | ServiceContent | undefined
    isBt: boolean
    title: string
}) {
    return (
        <>
            {content?.picto && !isBt && (
                <Image
                    alt=""
                    aria-hidden="true"
                    className="mb-6 h-auto w-[55px] md:w-[62px]"
                    height={59}
                    src={content.picto}
                    width={62}
                />
            )}

            <h2 className="text-brand font-display mb-6 text-2xl font-extrabold md:text-[32px] md:leading-[42px]">
                {title}
            </h2>

            {content?.subtitle && (
                <h3 className="mb-6 text-xl leading-snug font-extrabold text-white md:text-[28.8px] md:leading-[37.44px]">
                    {content.subtitle}
                </h3>
            )}
        </>
    )
}

function ServiceSection({
    bodyClass,
    isBt,
    section,
}: {
    bodyClass: string
    isBt: boolean
    section: Section
}) {
    const { heading } = section

    return (
        <div className={isBt ? 'mt-[45px]' : 'mt-8'}>
            {heading &&
                (isBt ? (
                    <h3 className="text-brand mb-5 border-b border-[rgba(255,233,0,0.2)] pb-2.5 text-xl font-bold md:text-[25.6px] md:leading-[33px]">
                        {heading}
                    </h3>
                ) : (
                    <p
                        className={`text-brand mb-3 font-bold ${bodyClass.replace('font-light', '')}`}>
                        {heading}
                    </p>
                ))}
            <Paragraphs
                className={`space-y-4 ${bodyClass}`}
                text={cleanSectionBody(section.body, heading)}
            />
        </div>
    )
}

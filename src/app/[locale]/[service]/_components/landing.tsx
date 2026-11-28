import { getLocale, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'

import type { Locale } from '@/i18n/routing'

import { JsonLd } from '@/components/json-ld/json-ld'
import { PageHero } from '@/components/page-hero/page-hero'
import { SubpagePanel } from '@/components/subpage-panel/subpage-panel'
import { MarkedText } from '@/components/ui/marked-text'
import { getLandingBySlug } from '@/lib/cms'
import { breadcrumbSchema, serviceSchema } from '@/lib/schema'

export async function LandingView({ slug }: { slug: string }) {
    const locale = (await getLocale()) as Locale
    const t = await getTranslations()
    const c = await getLandingBySlug(slug, locale)
    if (!c) notFound()

    const introParagraphs = c.intro.split('\n\n').filter(Boolean)
    const bodyClass =
        'text-[15px] leading-[1.8] font-light text-white/90 md:text-[19px]'

    return (
        <>
            <JsonLd
                data={serviceSchema(locale, {
                    description: c.intro.replaceAll(/\s+/g, ' ').slice(0, 300),
                    name: c.heroTitle,
                    slug,
                })}
            />
            <JsonLd
                data={breadcrumbSchema(locale, [
                    { name: t('common.home'), path: '/' },
                    { name: c.heroTitle, path: `/${slug}` },
                ])}
            />
            <PageHero title={c.heroTitle} />

            <SubpagePanel>
                {c.slogan && (
                    <h2 className="text-brand font-display mb-6 text-2xl font-extrabold md:text-[32px] md:leading-[42px]">
                        {c.slogan}
                    </h2>
                )}

                <div className={`space-y-5 ${bodyClass}`}>
                    {introParagraphs.map((p, i) => (
                        <p className="whitespace-pre-line" key={i}>
                            <MarkedText text={p} />
                        </p>
                    ))}
                </div>

                {c.sections.map((sec, i) => {
                    const paragraphs = sec.body.split('\n\n').filter(Boolean)
                    return (
                        <div className="mt-8" key={i}>
                            {sec.heading && (
                                <p
                                    className={`text-brand mb-3 font-bold ${bodyClass.replace('font-light', '')}`}>
                                    {sec.heading}
                                </p>
                            )}
                            <div className={`space-y-4 ${bodyClass}`}>
                                {paragraphs.map((p, j) => (
                                    <p className="whitespace-pre-line" key={j}>
                                        <MarkedText text={p} />
                                    </p>
                                ))}
                            </div>
                        </div>
                    )
                })}

                {c.motto && (
                    <div className="border-brand bg-brand/5 mt-10 rounded-r-[15px] border-l-4 p-6">
                        <p className="text-brand text-lg font-bold md:text-xl md:leading-relaxed">
                            {c.motto}
                        </p>
                    </div>
                )}
            </SubpagePanel>
        </>
    )
}

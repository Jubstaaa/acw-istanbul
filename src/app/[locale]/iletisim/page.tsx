import type { Metadata } from 'next'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import type { Locale } from '@/i18n/routing'
import { siteConfig } from '@/lib/site-config'
import { PageHero } from '@/components/layout/page-hero'
import { ContactForm } from '@/components/contact/contact-form'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    const t = await getTranslations({ locale, namespace: 'contact' })
    return {
        title: t('title'),
        description: t('subtitle'),
        alternates: { canonical: '/iletisim' },
    }
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale: raw } = await params
    const locale = raw as Locale
    setRequestLocale(locale)
    const t = await getTranslations('contact')
    const tc = await getTranslations('common')

    return (
        <>
            <PageHero kicker={t('title')} title={t('title')} description={t('subtitle')} />

            <section className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.3fr]">
                <div className="space-y-8">
                    <InfoRow icon={<MapPin className="size-5" />} label={tc('address')}>
                        {siteConfig.contact.address}
                    </InfoRow>
                    <InfoRow icon={<Phone className="size-5" />} label={tc('phone')}>
                        <div className="flex flex-col">
                            {siteConfig.contact.phones.map((p) => (
                                <a
                                    key={p}
                                    href={`tel:${p.replace(/\s/g, '')}`}
                                    className="hover:text-ink-900"
                                >
                                    {p}
                                </a>
                            ))}
                        </div>
                    </InfoRow>
                    <InfoRow icon={<Mail className="size-5" />} label={tc('email')}>
                        <a
                            href={`mailto:${siteConfig.contact.email}`}
                            className="hover:text-ink-900"
                        >
                            {siteConfig.contact.email}
                        </a>
                    </InfoRow>
                    <InfoRow
                        icon={<Clock className="size-5" />}
                        label={locale === 'tr' ? 'Çalışma Saatleri' : 'Working Hours'}
                    >
                        {locale === 'tr'
                            ? 'Pazartesi – Cuma, 09:00 – 18:00'
                            : 'Monday – Friday, 09:00 – 18:00'}
                    </InfoRow>

                    <div className="border-ink-900/10 overflow-hidden rounded-2xl border">
                        <iframe
                            title="ACW İstanbul"
                            src={`https://www.google.com/maps?q=${siteConfig.contact.mapLat},${siteConfig.contact.mapLng}&z=16&output=embed`}
                            className="h-64 w-full"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </div>

                <ContactForm locale={locale} />
            </section>
        </>
    )
}

function InfoRow({
    icon,
    label,
    children,
}: {
    icon: React.ReactNode
    label: string
    children: React.ReactNode
}) {
    return (
        <div className="flex gap-4">
            <span className="bg-ink-900 text-brand grid size-11 shrink-0 place-items-center rounded-xl">
                {icon}
            </span>
            <div>
                <div className="text-ink-400 text-xs font-semibold tracking-widest uppercase">
                    {label}
                </div>
                <div className="text-ink-600 mt-1">{children}</div>
            </div>
        </div>
    )
}

import type { Metadata } from 'next'
import Image from 'next/image'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { MapPin, Phone, Mail } from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { Locale } from '@/i18n/routing'
import { localizedAlternates } from '@/lib/seo'
import { siteConfig } from '@/lib/site-config'
import { PageHero } from '@/components/layout/page-hero'
import { socialIcons } from '@/components/layout/site-footer'
import { ContactForm } from '@/components/contact/contact-form'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    return {
        title: locale === 'en' ? 'Contact' : 'İletişim',
        description:
            locale === 'en'
                ? 'Get in touch with ACW İstanbul advertising agency — Şişli, İstanbul. Call, email or send us your project brief.'
                : 'ACW İstanbul reklam ajansına ulaşın — Şişli, İstanbul. Arayın, e-posta gönderin veya projenizi iletin.',
        alternates: localizedAlternates(locale as Locale, '/iletisim'),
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
            <PageHero title={t('title')} />

            <section className="panel relative bg-[url('/assets/images/bg-neler-yapiyoruz.jpg')] bg-black py-16 text-white md:py-24">
                <div className="bg-ink-950/80 pointer-events-none absolute inset-0" />

                <div className="container-x relative grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:items-start">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl md:rounded-[30px] md:p-10">
                        <h2 className="font-display text-2xl font-black uppercase md:text-[40px] md:leading-[48px]">
                            {t('heroTitle')}
                        </h2>
                        <p className="mt-3 text-white/70">{t('heroSubtitle')}</p>

                        <div className="mt-10 space-y-7">
                            <InfoRow icon={<MapPin className="size-5" />} label={tc('address')}>
                                {siteConfig.contact.address}
                            </InfoRow>
                            <InfoRow icon={<Phone className="size-5" />} label={tc('phone')}>
                                <div className="flex flex-col">
                                    {siteConfig.contact.phones.map((p) => (
                                        <a
                                            key={p}
                                            href={`tel:${p.replace(/\s/g, '')}`}
                                            className="hover:text-brand transition-colors"
                                        >
                                            {p}
                                        </a>
                                    ))}
                                </div>
                            </InfoRow>
                            <InfoRow icon={<Mail className="size-5" />} label={tc('email')}>
                                <a
                                    href={`mailto:${siteConfig.contact.email}`}
                                    className="hover:text-brand transition-colors"
                                >
                                    {siteConfig.contact.email}
                                </a>
                            </InfoRow>
                        </div>

                        <div className="mt-10">
                            <h4 className="text-brand text-xs font-bold tracking-widest uppercase">
                                {t('socialTitle')}
                            </h4>
                            <div className="mt-4 flex flex-wrap gap-2.5">
                                {socialIcons.map(({ key, href, icon }) => (
                                    <a
                                        key={key}
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={key}
                                        className="hover:border-brand hover:bg-brand hover:text-ink-900 grid size-11 place-items-center rounded-lg border border-white/10 bg-white/5 text-white transition-colors"
                                    >
                                        <FontAwesomeIcon icon={icon} className="size-4!" />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    <ContactForm locale={locale} />
                </div>
            </section>

            <Image
                src="/assets/images/resim.webp"
                alt="ACW İstanbul"
                width={1600}
                height={419}
                sizes="100vw"
                className="mt-12 h-auto w-full"
            />

            <iframe
                src={siteConfig.contact.mapEmbedUrl}
                title={locale === 'en' ? 'ACW İstanbul location' : 'ACW İstanbul konum haritası'}
                className="block h-[450px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
            />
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
            <span className="text-brand mt-0.5 shrink-0">{icon}</span>
            <div>
                <div className="text-brand text-xs font-bold tracking-widest uppercase">{label}</div>
                <div className="mt-1.5 text-white/90">{children}</div>
            </div>
        </div>
    )
}

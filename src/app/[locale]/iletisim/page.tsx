import type { Metadata } from 'next'

import Image from 'next/image'

import {
    faEnvelope,
    faLocationDot,
    faPhone,
} from '@fortawesome/free-solid-svg-icons'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { ContactForm } from '@/components/contact/contact-form'
import { PageHero } from '@/components/layout/page-hero'
import { FaIcon } from '@/components/ui/fa-icon'
import type { Locale } from '@/i18n/routing'
import { localizedAlternates } from '@/lib/seo'
import { siteConfig } from '@/lib/site-config'

// Legacy /iletisim left-card social strip — old order, vimeo included.
const contactSocials = [
    {
        href: siteConfig.socials.facebook,
        img: '/assets/images/facebook.png',
        key: 'facebook',
    },
    {
        href: siteConfig.socials.twitter,
        img: '/assets/images/twitter.png',
        key: 'twitter',
    },
    {
        href: siteConfig.socials.instagram,
        img: '/assets/images/instagram.png',
        key: 'instagram',
    },
    {
        href: siteConfig.socials.linkedin,
        img: '/assets/images/linkedin.png',
        key: 'linkedin',
    },
    {
        href: siteConfig.socials.youtube,
        img: '/assets/images/youtube.png',
        key: 'youtube',
    },
    {
        href: siteConfig.socials.pinterest,
        img: '/assets/images/pinterest.png',
        key: 'pinterest',
    },
    {
        href: siteConfig.socials.behance,
        img: '/assets/images/Be.png',
        key: 'behance',
    },
    {
        href: 'https://vimeo.com/manage/videos',
        img: '/assets/images/Vkontakte.png',
        key: 'vimeo',
    },
]

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    return {
        alternates: localizedAlternates(locale as Locale, '/iletisim'),
        description:
            locale === 'en'
                ? 'Get in touch with ACW İstanbul advertising agency — Şişli, İstanbul. Call, email or send us your project brief.'
                : 'ACW İstanbul reklam ajansına ulaşın — Şişli, İstanbul. Arayın, e-posta gönderin veya projenizi iletin.',
        title: locale === 'en' ? 'Contact' : 'İletişim',
    }
}

export default async function ContactPage({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale: raw } = await params
    const locale = raw as Locale
    setRequestLocale(locale)
    const t = await getTranslations('contact')
    const tc = await getTranslations('common')

    return (
        <>
            <PageHero title={t('title')} />

            <section className="panel relative bg-black bg-[url('/assets/images/bg-neler-yapiyoruz.jpg')] py-16 text-white md:py-24">
                <div className="bg-ink-950/80 pointer-events-none absolute inset-0" />

                <div className="container-x relative grid gap-8 lg:grid-cols-[1fr_2fr] lg:items-start">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-[15px] md:rounded-[30px] md:p-[50px]">
                        <h2 className="font-display text-2xl font-black uppercase md:text-[40px] md:leading-[48px]">
                            {t('heroTitle')}
                        </h2>
                        <p className="mt-3 text-white/70">
                            {t('heroSubtitle')}
                        </p>

                        <div className="mt-10 space-y-7">
                            <InfoRow
                                label={tc('address')}
                                icon={
                                    <FaIcon
                                        className="size-5"
                                        icon={faLocationDot}
                                    />
                                }>
                                {siteConfig.contact.address}
                            </InfoRow>
                            <InfoRow
                                label={tc('phone')}
                                icon={
                                    <FaIcon className="size-5" icon={faPhone} />
                                }>
                                <div className="flex flex-col">
                                    {siteConfig.contact.phones.map(p => (
                                        <a
                                            key={p}
                                            className="hover:text-brand transition-colors"
                                            href={`tel:${p.replace(/\s/g, '')}`}>
                                            {p}
                                        </a>
                                    ))}
                                </div>
                            </InfoRow>
                            <InfoRow
                                label={tc('email')}
                                icon={
                                    <FaIcon
                                        className="size-5"
                                        icon={faEnvelope}
                                    />
                                }>
                                <a
                                    className="hover:text-brand transition-colors"
                                    href={`mailto:${siteConfig.contact.email}`}>
                                    {siteConfig.contact.email}
                                </a>
                            </InfoRow>
                        </div>

                        <div className="mt-10">
                            <h4 className="text-brand text-xs font-bold tracking-widest uppercase">
                                {t('socialTitle')}
                            </h4>
                            {/* Legacy left-card socials — 8 colored 24px PNGs in 44px
                                boxes (facebook … vimeo, old order). */}
                            <div className="mt-4 flex flex-wrap gap-3">
                                {contactSocials.map(({ href, img, key }) => (
                                    <a
                                        key={key}
                                        aria-label={key}
                                        className="hover:border-brand grid size-11 place-items-center rounded-[10px] border border-white/10 bg-white/5 transition-colors"
                                        href={href}
                                        rel="noopener noreferrer nofollow"
                                        target="_blank">
                                        <Image
                                            alt=""
                                            className="size-6"
                                            height={24}
                                            src={img}
                                            width={24}
                                        />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    <ContactForm locale={locale} />
                </div>
            </section>
            {/* Legacy order: the İstanbul panorama + Google map render inside
                the shared footer (SiteFooter) after the contact block. */}
        </>
    )
}

function InfoRow({
    children,
    icon,
    label,
}: {
    children: React.ReactNode
    icon: React.ReactNode
    label: string
}) {
    return (
        <div className="flex gap-4">
            <span className="text-brand mt-0.5 shrink-0">{icon}</span>
            <div>
                <div className="text-brand text-xs font-bold tracking-widest uppercase">
                    {label}
                </div>
                <div className="mt-1.5 text-white/90">{children}</div>
            </div>
        </div>
    )
}

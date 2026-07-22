import type { ReactNode } from 'react'

import Image from 'next/image'

import {
    faEnvelope,
    faLocationDot,
    faPhone,
} from '@fortawesome/free-solid-svg-icons'
import { getTranslations } from 'next-intl/server'

import { ContactForm } from '@/components/contact-form/contact-form'
import { PageHero } from '@/components/page-hero/page-hero'
import { FaIcon } from '@/components/ui/fa-icon'
import type { SiteSettings } from '@/lib/cms'
import { getSiteSettings } from '@/lib/cms'

import { contactSocials } from './contact.constants'

interface InfoRowProps {
    children: ReactNode
    icon: ReactNode
    label: string
}

function InfoRow({ children, icon, label }: InfoRowProps) {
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

export async function ContactView() {
    const t = await getTranslations('contact')
    const tc = await getTranslations('common')
    const settings = await getSiteSettings()

    return (
        <>
            <PageHero title={t('title')} />

            <section className="panel relative bg-black bg-[url('/assets/images/bg-neler-yapiyoruz.jpg')] py-16 text-white md:py-24">
                <div className="bg-ink-950/80 pointer-events-none absolute inset-0" />

                <div className="relative container grid gap-8 lg:grid-cols-[1fr_2fr] lg:items-start">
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
                                {settings.contact.address}
                            </InfoRow>
                            <InfoRow
                                label={tc('phone')}
                                icon={
                                    <FaIcon className="size-5" icon={faPhone} />
                                }>
                                <div className="flex flex-col">
                                    {settings.contact.phones.map(p => (
                                        <a
                                            key={p}
                                            className="hover:text-brand transition-colors"
                                            href={`tel:${p.replace(/[^0-9+]/g, '')}`}>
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
                                    href={`mailto:${settings.contact.email}`}>
                                    {settings.contact.email}
                                </a>
                            </InfoRow>
                        </div>

                        <div className="mt-10">
                            <h4 className="text-brand text-xs font-bold tracking-widest uppercase">
                                {t('socialTitle')}
                            </h4>
                            <div className="mt-4 flex flex-wrap gap-3">
                                {contactSocials
                                    .filter(
                                        ({ key }) =>
                                            settings.socials[
                                                key as keyof SiteSettings['socials']
                                            ]
                                    )
                                    .map(({ img, key }) => (
                                        <a
                                            key={key}
                                            aria-label={key}
                                            className="hover:border-brand grid size-11 place-items-center rounded-[10px] border border-white/10 bg-white/5 transition-colors"
                                            rel="noopener noreferrer nofollow"
                                            target="_blank"
                                            href={
                                                settings.socials[
                                                    key as keyof SiteSettings['socials']
                                                ]
                                            }>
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

                    <ContactForm />
                </div>
            </section>
        </>
    )
}

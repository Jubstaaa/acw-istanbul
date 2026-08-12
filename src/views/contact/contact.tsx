import type { ReactNode } from 'react'

//import Image from 'next/image'

import {
    faBehance,
    faFacebookF,
    faInstagram,
    faLinkedinIn,
    faPinterestP,
    faXTwitter,
    faYoutube,
} from '@fortawesome/free-brands-svg-icons'
import {
    faBullseye,
    faCalendar,
    faChartLine,
    faUserTie,
} from '@fortawesome/free-solid-svg-icons'
import { getTranslations } from 'next-intl/server'

import { ContactForm } from '@/components/contact-form/contact-form'
import { PageHero } from '@/components/page-hero/page-hero'
import { FaIcon } from '@/components/ui/fa-icon'
import type { Locale } from '@/i18n/routing'

interface FeatureRowProps {
    children: ReactNode
    icon: ReactNode
    title: string
}

function FeatureRow({ children, icon, title }: FeatureRowProps) {
    return (
        <div className="flex items-center gap-5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#FFDE00]/20 bg-[#181816] text-[#FFDE00]">
                {icon}
            </div>
            <div>
                <h4 className="text-base font-bold text-white">{title}</h4>
                <p className="mt-0.5 text-xs text-[#888888] md:text-sm">
                    {children}
                </p>
            </div>
        </div>
    )
}

export async function ContactView({ locale }: { locale?: Locale }) {
    const t = await getTranslations('contact')
    const isTr = locale === 'tr'

    const socialLinks = [
        {
            icon: faInstagram,
            label: 'Instagram',
            url: 'https://www.instagram.com/acwistanbull/',
        },
        {
            icon: faFacebookF,
            label: 'Facebook',
            url: 'https://www.facebook.com/acwistanbul',
        },
        { icon: faXTwitter, label: 'X', url: 'https://x.com/acwistanbul' },
        {
            icon: faLinkedinIn,
            label: 'LinkedIn',
            url: 'https://www.linkedin.com/in/acw-istanbul-reklam-ajansi-5b201b123/',
        },
        {
            icon: faYoutube,
            label: 'YouTube',
            url: 'https://www.youtube.com/channel/UCLX7uF7CBQyblR5yl9E0Wnw',
        },
        {
            icon: faBehance,
            label: 'Behance',
            url: 'https://www.behance.net/acwistanbul',
        },
        {
            icon: faPinterestP,
            label: 'Pinterest',
            url: 'https://tr.pinterest.com/acwistanbul/',
        },
    ]

    return (
        <div className="overflow-x-hidden">
            <PageHero title={t('title')} />

            <section className="relative bg-black py-16 text-white md:py-24">
                <div className="container mx-auto">
                    {/* Grid: Sol 4, Sağ 8 */}
                    <div className="grid items-start gap-12 lg:grid-cols-12">
                        {/* SOL TARAF: 4 Sütun */}
                        <div className="w-full space-y-8 lg:col-span-4">
                            <div className="space-y-4">
                                <h1 className="text-2xl leading-tight font-extrabold tracking-tight text-white uppercase md:text-2xl">
                                    {isTr ? 'Markanız İçin' : 'For Your Brand'}
                                    <br />
                                    <span className="text-[#FFDE00]">
                                        {isTr ? 'Ücretsiz' : 'Free'}
                                    </span>{' '}
                                    {isTr ? 'Ön Görüşme Alın' : 'Consultation'}
                                </h1>
                                <div className="h-1 w-12 bg-[#FFDE00]" />
                                <p className="pt-1 text-sm leading-relaxed text-[#A0A0A0] md:text-base">
                                    {isTr
                                        ? 'Markanızın mevcut durumunu ve büyüme hedeflerinizi birlikte değerlendirelim. Ekibimiz formunuzu inceleyerek size en uygun çözümleri sunmak için iletişime geçsin.'
                                        : "Let's evaluate your brand's current status and growth goals together. Our team will review your form and contact you to offer the best solutions."}
                                </p>
                            </div>

                            <div className="space-y-6 pt-2">
                                <FeatureRow
                                    icon={
                                        <FaIcon
                                            className="size-5"
                                            icon={faChartLine}
                                        />
                                    }
                                    title={
                                        isTr
                                            ? 'Ücretsiz Marka Analizi'
                                            : 'Free Brand Analysis'
                                    }>
                                    {isTr
                                        ? 'Mevcut durumunuzu analiz edip fırsatları belirliyoruz.'
                                        : 'We analyze your current status and identify opportunities.'}
                                </FeatureRow>
                                <FeatureRow
                                    icon={
                                        <FaIcon
                                            className="size-5"
                                            icon={faUserTie}
                                        />
                                    }
                                    title={
                                        isTr
                                            ? 'Kişiye Özel Strateji Önerisi'
                                            : 'Custom Strategy Proposal'
                                    }>
                                    {isTr
                                        ? 'Markanıza özel büyüme yol haritası çıkarıyoruz.'
                                        : 'We create a tailored growth roadmap for your brand.'}
                                </FeatureRow>
                                <FeatureRow
                                    icon={
                                        <FaIcon
                                            className="size-5"
                                            icon={faBullseye}
                                        />
                                    }
                                    title={
                                        isTr
                                            ? 'Sonuç Odaklı Yaklaşım'
                                            : 'Results-Driven Approach'
                                    }>
                                    {isTr
                                        ? 'Veriye dayalı, ölçülebilir ve sürdürülebilir çözümler.'
                                        : 'Data-driven, measurable, and sustainable solutions.'}
                                </FeatureRow>
                            </div>

                            <div className="flex items-center gap-4 rounded-2xl border border-white/5 bg-[#121210] p-5">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#FFDE00]/20 bg-[#1D1C16] text-[#FFDE00]">
                                    <FaIcon
                                        className="size-5"
                                        icon={faCalendar}
                                    />
                                </div>
                                <div>
                                    <h4 className="text-xs font-bold text-white md:text-sm">
                                        {isTr
                                            ? 'Ücretsiz danışmanlık görüşmeniz için formu doldurmanız yeterli.'
                                            : 'Just fill out the form for your free consultation meeting.'}
                                    </h4>
                                    <p className="mt-0.5 text-[11px] text-[#888888]">
                                        {isTr
                                            ? 'En kısa sürede sizlerle iletişime geçeceğiz.'
                                            : 'We will get in touch with you shortly.'}
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-3 pt-2">
                                <div className="flex items-center gap-4">
                                    <h4 className="shrink-0 text-xs font-bold tracking-widest text-[#FFDE00] uppercase">
                                        {isTr
                                            ? 'SOSYAL MEDYADA BİZ'
                                            : 'FIND US ON SOCIAL'}
                                    </h4>
                                    <div className="h-px w-full bg-white/10" />
                                </div>
                                {/* Sosyal Medya İkonları: İkonlar küçültüldü, gap-2 ile PC'de de boşluk daraltıldı */}
                                <div className="flex items-center gap-2.5 pt-1">
                                    {socialLinks.map(social => (
                                        <a
                                            key={social.label}
                                            aria-label={social.label}
                                            className="grid size-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-[#141414] text-white transition-colors hover:border-[#FFDE00] hover:text-[#FFDE00]"
                                            href={social.url}
                                            rel="noopener noreferrer nofollow"
                                            target="_blank">
                                            <FaIcon
                                                className="size-3.5"
                                                icon={social.icon}
                                            />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* SAĞ TARAF: 8 Sütun */}
                        <div className="w-full lg:col-span-8">
                            <ContactForm />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

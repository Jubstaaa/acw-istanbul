import Image from 'next/image'

import {
    faBehance,
    faFacebookF,
    faInstagram,
    faLinkedinIn,
    faPinterestP,
    faTiktok,
    faVimeoV,
    faXTwitter,
    faYoutube,
} from '@fortawesome/free-brands-svg-icons'

import { ContactForm } from '@/components/contact-form/contact-form'
import { FaIcon } from '@/components/ui/fa-icon'
import type { Locale } from '@/i18n/routing'
import { CDN_BASE } from '@/lib/cdn'

const SOCIAL_LINKS = [
    {
        icon: faLinkedinIn,
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/in/acw-istanbul-reklam-ajansi-5b201b123/',
    },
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
    {
        icon: faYoutube,
        label: 'YouTube',
        url: 'https://www.youtube.com/channel/UCLX7uF7CBQyblR5yl9E0Wnw',
    },
    {
        icon: faXTwitter,
        label: 'X',
        url: 'https://x.com/acwistanbul',
    },
    {
        icon: faPinterestP,
        label: 'Pinterest',
        url: 'https://tr.pinterest.com/acwistanbul/',
    },
    {
        icon: faTiktok,
        label: 'TikTok',
        url: 'https://www.tiktok.com/@acwistanbul',
    },
    {
        icon: faBehance,
        label: 'Behance',
        url: 'https://www.behance.net/acwistanbul',
    },
    {
        icon: faVimeoV,
        label: 'Vimeo',
        url: 'https://vimeo.com/acwistanbul',
    },
]

interface ContactSectionProps {
    // Width of the content column; each page keeps its own grid.
    contentClassName?: string
    // h1 on the contact page, where this block is the page's subject.
    headingLevel: 'h1' | 'h2'
    locale: Locale
}

export function ContactSection({
    contentClassName = 'mx-auto max-w-7xl px-6 md:px-16',
    headingLevel: Heading,
    locale,
}: ContactSectionProps) {
    const isTr = locale === 'tr'
    // As the contact page's h1 the section sits right under the page hero, so
    // its background is part of the first screen.
    const isPageSubject = Heading === 'h1'

    return (
        <section className="relative bg-black py-16 text-white md:py-24">
            <div className="absolute inset-0 z-0">
                <Image
                    fill
                    alt="Background"
                    className="object-cover object-center"
                    fetchPriority={isPageSubject ? 'high' : 'auto'}
                    loading={isPageSubject ? 'eager' : 'lazy'}
                    sizes="100vw"
                    src={`${CDN_BASE}/media/bg-acw-istanbul-reklam-ajansi.png`}
                />
            </div>

            <div className={`relative z-10 ${contentClassName}`}>
                <div className="grid items-center gap-12 lg:grid-cols-12">
                    <div className="flex w-full flex-col justify-center space-y-8 lg:col-span-5">
                        <div className="space-y-6">
                            <Heading className="text-2xl leading-tight font-extrabold tracking-tight text-white uppercase md:text-3xl">
                                {isTr ? 'MARKANIZ İÇİN' : 'FOR YOUR BRAND'}
                                <br />
                                <span className="text-[#FFDE00]">
                                    {isTr ? 'ÜCRETSİZ' : 'FREE'}
                                </span>{' '}
                                {isTr ? 'ÖN GÖRÜŞME ALIN' : 'CONSULTATION'}
                            </Heading>

                            <div className="space-y-1 text-base font-normal text-white md:text-lg">
                                <p>
                                    {isTr
                                        ? "ACW İstanbul'u "
                                        : 'ACW Istanbul is '}
                                    <span className="font-bold text-[#FFDE00]">
                                        {isTr
                                            ? '"her işi yapan"'
                                            : '"not an agency'}
                                    </span>
                                </p>
                                <p>
                                    {isTr
                                        ? 'bir reklam ajansı olarak düşünmeyin.'
                                        : 'that does everything."'}
                                </p>
                            </div>

                            <p className="text-xs leading-relaxed text-[#A0A0A0] md:text-sm">
                                {isTr ? (
                                    <>
                                        Biz;{' '}
                                        <strong className="font-bold text-white">
                                            ACW İstanbul
                                        </strong>{' '}
                                        bünyesinde yer alan alanında uzman
                                        profesyonellerimizle,{' '}
                                        <strong className="font-bold text-white">
                                            müşterilerimizin markalarını
                                            birlikte yöneten
                                        </strong>
                                        ; stratejiden uygulamaya tüm süreci
                                        kontrollü, tutarlı ve sonuç odaklı
                                        şekilde yürüten entegre bir reklam
                                        ajansıyız.
                                    </>
                                ) : (
                                    <>
                                        We are an integrated advertising agency
                                        that{' '}
                                        <strong className="font-bold text-white">
                                            manages our clients&apos; brands
                                            together
                                        </strong>{' '}
                                        with our expert professionals within{' '}
                                        <strong className="font-bold text-white">
                                            ACW Istanbul
                                        </strong>
                                        ; executing the entire process from
                                        strategy to implementation in a
                                        controlled, consistent, and
                                        results-oriented manner.
                                    </>
                                )}
                            </p>

                            <div className="space-y-3 pt-2">
                                <h3 className="text-base font-bold text-[#FFDE00] md:text-lg">
                                    {isTr
                                        ? 'Geniş Bir Mutfak,'
                                        : 'A Wide Kitchen,'}
                                    <br />
                                    {isTr
                                        ? 'Her Alanda Ayrı Uzmanlık.'
                                        : 'Separate Expertise in Every Field.'}
                                </h3>
                                <p className="text-xs leading-relaxed text-[#A0A0A0] md:text-sm">
                                    {isTr ? (
                                        <>
                                            Sosyal medya yönetiminden{' '}
                                            <strong className="font-bold text-white">
                                                kreatif tasarıma
                                            </strong>
                                            , web ve yazılımdan{' '}
                                            <strong className="font-bold text-white">
                                                yapay zekâ
                                            </strong>{' '}
                                            çözümlerine; video prodüksiyonundan{' '}
                                            <strong className="font-bold text-white">
                                                SEO ve GEO
                                            </strong>{' '}
                                            çalışmalarına,{' '}
                                            <strong className="font-bold text-white">
                                                Google Ads ve Meta Ads
                                            </strong>{' '}
                                            yönetiminden mobil uygulama
                                            geliştirmeye kadar markanızın
                                            ihtiyaç duyduğu farklı uzmanlıkları{' '}
                                            <strong className="font-bold text-[#FFDE00]">
                                                tek bir strateji altında bir
                                                araya getiriyoruz.
                                            </strong>{' '}
                                            Amacımız size çok sayıda hizmet
                                            satmak değil; markanızın ihtiyaç
                                            duyduğu doğru uzmanlıkları
                                            belirleyerek, tüm iletişim ve{' '}
                                            <strong className="font-bold text-[#FFDE00]">
                                                dijital süreçlerinizi kontrollü,
                                                tutarlı ve ölçülebilir şekilde
                                                yönetmek.
                                            </strong>
                                        </>
                                    ) : (
                                        <>
                                            From social media management to{' '}
                                            <strong className="font-bold text-white">
                                                creative design
                                            </strong>
                                            , web and software to{' '}
                                            <strong className="font-bold text-white">
                                                artificial intelligence
                                            </strong>{' '}
                                            solutions; from video production to{' '}
                                            <strong className="font-bold text-white">
                                                SEO and GEO
                                            </strong>{' '}
                                            works, from{' '}
                                            <strong className="font-bold text-white">
                                                Google Ads and Meta Ads
                                            </strong>{' '}
                                            management to mobile app
                                            development, we bring together the
                                            different expertise your brand needs{' '}
                                            <strong className="font-bold text-[#FFDE00]">
                                                under a single strategy.
                                            </strong>{' '}
                                            Our goal is not to sell you numerous
                                            services; but to determine the right
                                            expertise your brand needs, and
                                            manage all your communication and{' '}
                                            <strong className="font-bold text-[#FFDE00]">
                                                digital processes in a
                                                controlled, consistent, and
                                                measurable way.
                                            </strong>
                                        </>
                                    )}
                                </p>
                            </div>
                        </div>

                        <div className="space-y-3 pt-5 lg:mt-[60px]">
                            <h4 className="text-[11px] font-bold tracking-widest text-[#FFDE00] uppercase">
                                {isTr
                                    ? 'SOSYAL MEDYADA BİZİ TAKİP EDİNİZ'
                                    : 'FOLLOW US ON SOCIAL MEDIA'}
                            </h4>
                            <div className="flex flex-wrap items-center gap-2 pt-1">
                                {SOCIAL_LINKS.map(social => (
                                    <a
                                        key={social.label}
                                        aria-label={social.label}
                                        className="grid size-9 shrink-0 place-items-center rounded-none border border-white/65 bg-[#141414] text-white transition-colors hover:border-[#FFDE00] hover:text-[#FFDE00]"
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

                    <div className="w-full lg:col-span-7">
                        <ContactForm />
                    </div>
                </div>
            </div>
        </section>
    )
}

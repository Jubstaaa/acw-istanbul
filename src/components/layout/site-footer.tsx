import Image from 'next/image'

import {
    faBehance,
    faFacebookF,
    faInstagram,
    faLinkedinIn,
    faPinterestP,
    faXTwitter,
    faYoutube,
} from '@fortawesome/free-brands-svg-icons'
import { useTranslations } from 'next-intl'

import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { moreNav, presentationPdf, siteConfig } from '@/lib/site-config'

import { FooterNavRow } from './footer-nav-row'

// Exported so other legacy contact/social blocks (e.g. the `/iletisim` page's
// own "Sosyal Medyada Biz" panel) can reuse the same icon set without
// duplicating the platform → icon mapping.
export const socialIcons = [
    { href: siteConfig.socials.instagram, icon: faInstagram, key: 'instagram' },
    { href: siteConfig.socials.linkedin, icon: faLinkedinIn, key: 'linkedin' },
    { href: siteConfig.socials.behance, icon: faBehance, key: 'behance' },
    { href: siteConfig.socials.facebook, icon: faFacebookF, key: 'facebook' },
    { href: siteConfig.socials.twitter, icon: faXTwitter, key: 'twitter' },
    { href: siteConfig.socials.youtube, icon: faYoutube, key: 'youtube' },
    {
        href: siteConfig.socials.pinterest,
        icon: faPinterestP,
        key: 'pinterest',
    },
] as const

// Legacy footer social strip — 20x20 PNG glyphs, visual order left→right
// exactly as the old float:right list rendered them.
const footerSocials = [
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

export function SiteFooter({ locale }: { locale: Locale }) {
    const t = useTranslations('footer')
    const tn = useTranslations('nav')

    const careers = moreNav.find(item => item.href === '/insan-kaynaklari')!

    // Order matches the legacy inner-page footer link row exactly (Sunum
    // Kataloğu → Hemen Teklif Al → İnsan Kaynakları → S.S.S → Gizlilik
    // Politikası). The old homepage footer has no such row (hidden there).
    // İnsan Kaynakları / Teklif Al open site-wide modals on click (no page, no URL).
    const legalLinks = [
        {
            external: true,
            href: presentationPdf.href,
            label: presentationPdf.label[locale],
        },
        { href: '#teklif-al', label: tn('getQuote'), modal: 'teklif-al' },
        {
            href: '#insan-kaynaklari',
            label: careers.label[locale],
            modal: 'insan-kaynaklari',
        },
        {
            href: '/sikca-sorulan-sorular',
            label: locale === 'en' ? 'FAQ' : 'S.S.S',
        },
        { href: '/gizlilik-politikasi', label: t('privacy') },
    ]

    return (
        // Legacy `#iletisim` — the old site's single shared footer block:
        // dark watermark background, contact column + social column, then the
        // full-bleed İstanbul panorama (resim.webp) and the Google map.
        <footer
            className="bg-black bg-[url('/assets/images/bg-neler-yapiyoruz.jpg')] bg-cover bg-top pt-[50px] text-[#ccc]"
            id="iletisim">
            <div className="container-x">
                <div className="flex items-end">
                    <Image
                        alt="ACW İstanbul"
                        className="h-auto w-[168px] shrink-0"
                        height={56}
                        src="/assets/images/logo-transparent.png"
                        width={168}
                    />
                    <Image
                        alt=""
                        aria-hidden="true"
                        className="ml-[15px] h-[60px] w-auto shrink-0"
                        height={119}
                        src="/assets/images/logo-seperaator.png"
                        width={106}
                    />
                </div>

                <div className="mt-8 grid gap-10 lg:grid-cols-[2fr_1fr]">
                    <div>
                        <h2 className="text-[24px] leading-[36px] text-[#ccc]">
                            &quot;{t('callUs')}&quot;
                        </h2>
                        <p className="mt-2 text-base leading-[26px]">
                            <a
                                className="text-brand hover:underline"
                                href="tel:+902122160119">
                                +90 (212) 216 0119
                            </a>
                            {' | '}
                            <a
                                className="text-brand hover:underline"
                                href="tel:+905326453380">
                                +90 532 645 33 80
                            </a>
                            <br />
                            Mecidiyeköy Mah. Şehit Ahmet Sk. İz Çınar Konakları
                            No:12/14 Daire:1
                            <br />
                            Şişli - Mecidiyeköy/İstanbul
                            <br />
                            <a
                                className="text-brand hover:underline"
                                href={`mailto:${siteConfig.contact.email}`}>
                                {siteConfig.contact.email}
                            </a>
                        </p>

                        <FooterNavRow links={legalLinks} />
                    </div>

                    <div className="flex flex-col items-start lg:items-end lg:pt-[60px]">
                        <ul className="flex flex-wrap items-center gap-[15px]">
                            {footerSocials.map(({ href, img, key }) => (
                                <li key={key}>
                                    <a
                                        aria-label={key}
                                        className="block transition-transform duration-200 hover:scale-125"
                                        href={href}
                                        rel="noopener noreferrer nofollow"
                                        target="_blank">
                                        <Image
                                            alt=""
                                            className="size-5"
                                            height={20}
                                            src={img}
                                            width={20}
                                        />
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-4 w-full text-right text-base">
                            &quot;{t('followUs')}&quot;
                        </p>
                    </div>
                </div>

                <div className="mt-10 flex flex-wrap items-center justify-between gap-4 pb-2 text-base">
                    <p>
                        Copyright © {new Date().getFullYear()} ACW İstanbul
                        Reklam Ajansı{' '}
                        {locale === 'en'
                            ? 'All Rights Reserved.'
                            : 'Tüm Hakları Saklıdır.'}
                    </p>
                    <Link
                        className="text-brand hover:underline"
                        href="/gizlilik-politikasi">
                        {t('privacy')}
                    </Link>
                </div>
            </div>

            {/* Legacy footer visuals — full-bleed İstanbul panorama then the
                borderless 450px Google map at the very bottom of every page. */}
            <Image
                alt="ACW İstanbul Reklam Ajansı"
                className="mt-[50px] h-auto w-full"
                height={500}
                src="/assets/images/resim.webp"
                width={1920}
            />
            <iframe
                className="block h-[450px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={siteConfig.contact.mapEmbedUrl}
                title="ACW İstanbul Reklam Ajansı Konum Haritası"
            />
        </footer>
    )
}

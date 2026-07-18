import { useTranslations } from 'next-intl'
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
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { moreNav, presentationPdf, siteConfig } from '@/lib/site-config'
import { FooterNavRow } from './footer-nav-row'

// Exported so other legacy contact/social blocks (e.g. the `/iletisim` page's
// own "Sosyal Medyada Biz" panel) can reuse the same icon set without
// duplicating the platform → icon mapping.
export const socialIcons = [
    { key: 'instagram', href: siteConfig.socials.instagram, icon: faInstagram },
    { key: 'linkedin', href: siteConfig.socials.linkedin, icon: faLinkedinIn },
    { key: 'behance', href: siteConfig.socials.behance, icon: faBehance },
    { key: 'facebook', href: siteConfig.socials.facebook, icon: faFacebookF },
    { key: 'twitter', href: siteConfig.socials.twitter, icon: faXTwitter },
    { key: 'youtube', href: siteConfig.socials.youtube, icon: faYoutube },
    { key: 'pinterest', href: siteConfig.socials.pinterest, icon: faPinterestP },
] as const

// Legacy footer social strip — 20x20 PNG glyphs, visual order left→right
// exactly as the old float:right list rendered them.
const footerSocials = [
    { key: 'facebook', href: siteConfig.socials.facebook, img: '/assets/images/facebook.png' },
    { key: 'twitter', href: siteConfig.socials.twitter, img: '/assets/images/twitter.png' },
    { key: 'instagram', href: siteConfig.socials.instagram, img: '/assets/images/instagram.png' },
    { key: 'linkedin', href: siteConfig.socials.linkedin, img: '/assets/images/linkedin.png' },
    { key: 'youtube', href: siteConfig.socials.youtube, img: '/assets/images/youtube.png' },
    { key: 'pinterest', href: siteConfig.socials.pinterest, img: '/assets/images/pinterest.png' },
    { key: 'behance', href: siteConfig.socials.behance, img: '/assets/images/Be.png' },
    { key: 'vimeo', href: 'https://vimeo.com/manage/videos', img: '/assets/images/Vkontakte.png' },
]

export function SiteFooter({ locale }: { locale: Locale }) {
    const t = useTranslations('footer')
    const tn = useTranslations('nav')

    const careers = moreNav.find((item) => item.href === '/insan-kaynaklari')!

    // Order matches the legacy inner-page footer link row exactly (Sunum
    // Kataloğu → Hemen Teklif Al → İnsan Kaynakları → S.S.S → Gizlilik
    // Politikası). The old homepage footer has no such row (hidden there).
    // İnsan Kaynakları / Teklif Al open site-wide modals on click (no page, no URL).
    const legalLinks = [
        { href: presentationPdf.href, label: presentationPdf.label[locale], external: true },
        { href: '#teklif-al', label: tn('getQuote'), modal: 'teklif-al' },
        { href: '#insan-kaynaklari', label: careers.label[locale], modal: 'insan-kaynaklari' },
        { href: '/sikca-sorulan-sorular', label: locale === 'en' ? 'FAQ' : 'S.S.S' },
        { href: '/gizlilik-politikasi', label: t('privacy') },
    ]

    return (
        // Legacy `#iletisim` — the old site's single shared footer block:
        // dark watermark background, contact column + social column, then the
        // full-bleed İstanbul panorama (resim.webp) and the Google map.
        <footer
            id="iletisim"
            className="bg-[url('/assets/images/bg-neler-yapiyoruz.jpg')] bg-cover bg-top bg-black pt-[50px] text-[#ccc]"
        >
            <div className="mx-auto max-w-[1000px] px-4 lg:px-0">
                <div className="flex items-end">
                    <Image
                        src="/assets/images/logo-transparent.png"
                        alt="ACW İstanbul"
                        width={168}
                        height={56}
                        className="h-auto w-[168px] shrink-0"
                    />
                    <Image
                        src="/assets/images/logo-seperaator.png"
                        alt=""
                        aria-hidden="true"
                        width={106}
                        height={119}
                        className="ml-[15px] h-[60px] w-auto shrink-0"
                    />
                </div>

                <div className="mt-8 grid gap-10 lg:grid-cols-[2fr_1fr]">
                    <div>
                        <h2 className="text-[24px] leading-[36px] text-[#ccc] md:text-[32px] md:leading-[48px]">
                            &quot;{t('callUs')}&quot;
                        </h2>
                        <p className="mt-2 text-base leading-[26px]">
                            <a href="tel:+902122160119" className="text-brand hover:underline">
                                +90 (212) 216 0119
                            </a>
                            {' | '}
                            <a href="tel:+905326453380" className="text-brand hover:underline">
                                +90 532 645 33 80
                            </a>
                            <br />
                            Mecidiyeköy Mah. Şehit Ahmet Sk. İz Çınar Konakları No:12/14 Daire:1
                            <br />
                            Şişli - Mecidiyeköy/İstanbul
                            <br />
                            <a href={`mailto:${siteConfig.contact.email}`} className="text-brand hover:underline">
                                {siteConfig.contact.email}
                            </a>
                        </p>

                        <FooterNavRow links={legalLinks} />
                    </div>

                    <div className="flex flex-col items-start lg:items-end lg:pt-[60px]">
                        <ul className="flex flex-wrap items-center gap-[15px]">
                            {footerSocials.map(({ key, href, img }) => (
                                <li key={key}>
                                    <a
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer nofollow"
                                        aria-label={key}
                                        className="block transition-transform duration-200 hover:scale-125"
                                    >
                                        <Image src={img} alt="" width={20} height={20} className="size-5" />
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
                        Copyright © {new Date().getFullYear()} ACW İstanbul Reklam Ajansı{' '}
                        {locale === 'en' ? 'All Rights Reserved.' : 'Tüm Hakları Saklıdır.'}
                    </p>
                    <Link href="/gizlilik-politikasi" className="text-brand hover:underline">
                        {t('privacy')}
                    </Link>
                </div>
            </div>

            {/* Legacy footer visuals — full-bleed İstanbul panorama then the
                borderless 450px Google map at the very bottom of every page. */}
            <Image
                src="/assets/images/resim.webp"
                alt="ACW İstanbul Reklam Ajansı"
                width={1920}
                height={500}
                className="mt-[50px] h-auto w-full"
            />
            <iframe
                src={siteConfig.contact.mapEmbedUrl}
                title="ACW İstanbul Reklam Ajansı Konum Haritası"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-[450px] w-full border-0"
            />
        </footer>
    )
}

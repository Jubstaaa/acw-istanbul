import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { MapPin, Phone, Mail } from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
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
import { Logo } from './logo'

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

export function SiteFooter({ locale }: { locale: Locale }) {
    const t = useTranslations('footer')
    const tn = useTranslations('nav')

    const careers = moreNav.find((item) => item.href === '/insan-kaynaklari')!
    const faq = moreNav.find((item) => item.href === '/sikca-sorulan-sorular')!

    // Order matches the legacy footer link row exactly (Sunum Kataloğu → Hemen
    // Teklif Al → İnsan Kaynakları → S.S.S. → Gizlilik Politikası).
    const legalLinks = [
        { href: presentationPdf.href, label: presentationPdf.label[locale], external: true },
        { href: '/iletisim', label: tn('getQuote') },
        { href: careers.href, label: careers.label[locale] },
        { href: faq.href, label: faq.label[locale] },
        { href: '/gizlilik-politikasi', label: t('privacy') },
    ]

    return (
        // Legacy `#iletisim` — the old site's single shared footer/contact
        // block, present on every page (see home.html's `<footer id="iletisim">`).
        <footer id="iletisim" className="bg-ink-900 text-white">
            <div className="container-x py-16">
                <div className="flex items-center gap-3">
                    <Logo onDark />
                    <Image
                        src="/assets/images/logo-seperaator.png"
                        alt=""
                        aria-hidden="true"
                        width={58}
                        height={80}
                        className="h-20 w-auto shrink-0"
                    />
                </div>

                <div className="mt-10 grid gap-10 lg:grid-cols-[2fr_1fr] lg:divide-x lg:divide-white/10">
                    <div className="lg:pr-10">
                        <h3 className="text-ink-200 text-2xl font-bold">&quot;{t('callUs')}&quot;</h3>

                        <div className="text-brand mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xl font-extrabold">
                            <Phone className="size-4 shrink-0" />
                            {siteConfig.contact.phones.map((p, i) => (
                                <span key={p} className="flex items-center gap-x-3">
                                    {i > 0 && <span className="font-normal text-[#555]">|</span>}
                                    <a href={`tel:${p.replace(/\s/g, '')}`} className="hover:underline">
                                        {p}
                                    </a>
                                </span>
                            ))}
                        </div>

                        <div className="text-ink-300 mt-4 flex gap-3 text-sm">
                            <MapPin className="text-brand mt-0.5 size-4 shrink-0" />
                            <span>{siteConfig.contact.address}</span>
                        </div>

                        <div className="text-ink-300 mt-4 flex gap-3 text-sm">
                            <Mail className="text-brand mt-0.5 size-4 shrink-0" />
                            <a href={`mailto:${siteConfig.contact.email}`} className="text-brand hover:underline">
                                {siteConfig.contact.email}
                            </a>
                        </div>

                        <nav className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-bold tracking-wide uppercase">
                            {legalLinks.map((item, i) => (
                                <span key={item.href} className="flex items-center gap-x-3">
                                    {i > 0 && <span className="text-ink-600" aria-hidden="true">|</span>}
                                    {item.external ? (
                                        <a
                                            href={item.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="hover:text-brand"
                                        >
                                            {item.label}
                                        </a>
                                    ) : (
                                        <Link href={item.href} className="hover:text-brand">
                                            {item.label}
                                        </Link>
                                    )}
                                </span>
                            ))}
                        </nav>
                    </div>

                    <div className="lg:pl-10">
                        <h3 className="text-brand text-lg font-bold italic">&quot;{t('followUs')}&quot;</h3>
                        <div className="mt-5 flex flex-wrap gap-2.5">
                            {socialIcons.map(({ key, href, icon }) => (
                                <a
                                    key={key}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={key}
                                    className="hover:border-brand hover:bg-brand hover:text-ink-900 grid size-9 place-items-center rounded-md border border-white/20 text-white transition-colors"
                                >
                                    <FontAwesomeIcon icon={icon} className="size-4!" />
                                </a>
                            ))}
                        </div>
                        <p className="text-muted mt-6 text-xs">
                            Copyright © {new Date().getFullYear()} {siteConfig.legalName}. {t('rights')}
                        </p>
                    </div>
                </div>

                <div className="mt-12 overflow-hidden rounded-2xl">
                    <iframe
                        src={siteConfig.contact.mapEmbedUrl}
                        title="ACW İstanbul Reklam Ajansı Konum Haritası"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="h-[300px] w-full border-0 md:h-[450px]"
                    />
                </div>
            </div>
        </footer>
    )
}

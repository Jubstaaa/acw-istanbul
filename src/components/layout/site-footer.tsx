import { useTranslations } from 'next-intl'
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
import { mainNav, moreNav, presentationPdf, services, siteConfig } from '@/lib/site-config'
import { Logo } from './logo'

const socialIcons = [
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

    return (
        <footer className="bg-ink-950 text-ink-200 mt-auto">
            <div className="container-x grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
                <div className="max-w-xs">
                    <Logo onDark />
                    <p className="text-ink-400 mt-5 text-sm leading-relaxed">{t('followUs')}</p>
                    <div className="mt-6 flex flex-wrap gap-3">
                        {socialIcons.map(({ key, href, icon }) => (
                            <a
                                key={key}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={key}
                                className="text-ink-200 hover:border-brand hover:bg-brand hover:text-ink-900 grid size-10 place-items-center rounded-full border border-white/10 transition-colors shrink-0"
                            >
                                <FontAwesomeIcon icon={icon} className="size-4!" />
                            </a>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="text-sm font-semibold tracking-widest text-white uppercase">
                        {t('explore')}
                    </h3>
                    <ul className="mt-5 space-y-3 text-sm">
                        {[...mainNav, ...moreNav].map((item) => (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    className="text-ink-400 hover:text-brand transition-colors"
                                >
                                    {item.label[locale]}
                                </Link>
                            </li>
                        ))}
                        <li>
                            <a
                                href={presentationPdf.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-ink-400 hover:text-brand transition-colors"
                            >
                                {presentationPdf.label[locale]}
                            </a>
                        </li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-sm font-semibold tracking-widest text-white uppercase">
                        {t('servicesTitle')}
                    </h3>
                    <ul className="mt-5 space-y-3 text-sm">
                        {services.map((s) => (
                            <li key={s.slug}>
                                <Link
                                    href={`/${s.slug}`}
                                    className="text-ink-400 hover:text-brand transition-colors"
                                >
                                    {s.title[locale]}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h3 className="text-sm font-semibold tracking-widest text-white uppercase">
                        {tn('contact')}
                    </h3>
                    <ul className="text-ink-400 mt-5 space-y-4 text-sm">
                        <li className="flex gap-3">
                            <MapPin className="text-brand mt-0.5 size-4 shrink-0" />
                            <span>{siteConfig.contact.address}</span>
                        </li>
                        {siteConfig.contact.phones.map((p) => (
                            <li key={p} className="flex gap-3">
                                <Phone className="text-brand mt-0.5 size-4 shrink-0" />
                                <a
                                    href={`tel:${p.replace(/\s/g, '')}`}
                                    className="hover:text-brand"
                                >
                                    {p}
                                </a>
                            </li>
                        ))}
                        <li className="flex gap-3">
                            <Mail className="text-brand mt-0.5 size-4 shrink-0" />
                            <a
                                href={`mailto:${siteConfig.contact.email}`}
                                className="hover:text-brand"
                            >
                                {siteConfig.contact.email}
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-white/10">
                <div className="container-x text-ink-400 flex flex-col items-center justify-between gap-3 py-6 text-xs sm:flex-row">
                    <p>
                        © {new Date().getFullYear()} {siteConfig.legalName}. {t('rights')}
                    </p>
                    <Link href="/gizlilik-politikasi" className="hover:text-brand">
                        {t('privacy')}
                    </Link>
                </div>
            </div>
        </footer>
    )
}

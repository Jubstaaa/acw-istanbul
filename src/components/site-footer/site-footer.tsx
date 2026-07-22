import Image from 'next/image'

import { getLocale, getTranslations } from 'next-intl/server'

import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import type { SiteSettings } from '@/lib/cms'
import { moreNav, presentationPdf } from '@/lib/site-config'

import { FooterNavRow } from './footer-nav-row'
import { footerSocials } from './site-footer.constants'
import type { FooterNavLink } from './site-footer.types'

export async function SiteFooter({ settings }: { settings: SiteSettings }) {
    const locale = (await getLocale()) as Locale
    const t = await getTranslations('footer')
    const tn = await getTranslations('nav')

    const careers = moreNav.find(item => item.href === '/insan-kaynaklari')!

    const legalLinks: FooterNavLink[] = [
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
            label: t('faq'),
        },
        { href: '/gizlilik-politikasi', label: t('privacy') },
    ]

    return (
        <footer
            className="bg-black bg-[url('/assets/images/bg-neler-yapiyoruz.jpg')] bg-cover bg-top pt-[50px] text-[#ccc]"
            id="iletisim">
            <div className="container">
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
                            {settings.contact.phones.map((phone, i) => (
                                <span key={phone}>
                                    {i > 0 && ' | '}
                                    <a
                                        className="text-brand hover:underline"
                                        href={`tel:${phone.replace(/[^0-9+]/g, '')}`}>
                                        {phone}
                                    </a>
                                </span>
                            ))}
                            <br />
                            {settings.contact.address}
                            <br />
                            <a
                                className="text-brand hover:underline"
                                href={`mailto:${settings.contact.email}`}>
                                {settings.contact.email}
                            </a>
                        </p>

                        <FooterNavRow links={legalLinks} />
                    </div>

                    <div className="flex flex-col items-start lg:items-end lg:pt-[60px]">
                        <ul className="flex flex-wrap items-center gap-[15px]">
                            {footerSocials
                                .filter(
                                    ({ key }) =>
                                        settings.socials[
                                            key as keyof SiteSettings['socials']
                                        ]
                                )
                                .map(({ img, key }) => (
                                    <li key={key}>
                                        <a
                                            aria-label={key}
                                            className="block transition-transform duration-200 hover:scale-125"
                                            rel="noopener noreferrer nofollow"
                                            target="_blank"
                                            href={
                                                settings.socials[
                                                    key as keyof SiteSettings['socials']
                                                ]
                                            }>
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
                        Reklam Ajansı {t('rights')}
                    </p>
                    <Link
                        className="text-brand hover:underline"
                        href="/gizlilik-politikasi">
                        {t('privacy')}
                    </Link>
                </div>
            </div>

            <Image
                alt="ACW İstanbul Reklam Ajansı"
                className="mt-[50px] h-auto w-full"
                height={500}
                src="/assets/images/resim.webp"
                width={1920}
            />
            {settings.contact.mapEmbedUrl && (
                <iframe
                    className="block h-[450px] w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    src={settings.contact.mapEmbedUrl}
                    title="ACW İstanbul Reklam Ajansı Konum Haritası"
                />
            )}
        </footer>
    )
}

import type { ReactNode } from 'react'

import type { Metadata } from 'next'

import { notFound } from 'next/navigation'

import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { Analytics } from '@/components/analytics/analytics'
import { GoogleConsentDefault } from '@/components/analytics/google-consent-default'
import { CareerModal } from '@/components/career-modal/career-modal'
import { ChatWidget } from '@/components/chat-widget/chat-widget'
import { CookieConsent } from '@/components/cookie-consent/cookie-consent'
import { FloatingActions } from '@/components/floating-actions/floating-actions'
import { JsonLd } from '@/components/json-ld/json-ld'
import { QuoteModal } from '@/components/quote-modal/quote-modal'
import { RouteVisible } from '@/components/route-visible/route-visible'
import { SiteFooter } from '@/components/site-footer/site-footer'
import { SiteHeader } from '@/components/site-header/site-header'
import { type Locale, routing } from '@/i18n/routing'
import { getSiteSettings } from '@/lib/cms'
import { fontSans } from '@/lib/fonts'
import { siteGraph } from '@/lib/schema'
import { localizedAlternates } from '@/lib/seo'
import { siteConfig } from '@/lib/site-config'

import '../globals.css'

// No path is rendered at build: the build has an empty database. Every page
// under [locale] renders on its first request and is cached until a CMS
// change revalidates it (the collection hooks). An empty array, not a
// missing function, keeps them cacheable rather than fully dynamic.
export function generateStaticParams() {
    return []
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale: raw } = await params
    const locale = raw as Locale
    const en = locale === 'en'
    return {
        alternates: localizedAlternates(locale, '/'),
        description: en
            ? 'ACW Advertising Agency in Istanbul offers web software, web design, corporate identity, social media management and film production services with its creative team.'
            : "İstanbul'daki ACW Reklam Ajansı, yaratıcı ekibiyle web yazılım, web tasarım, kurumsal kimlik, sosyal medya yönetimi ve film prodüksiyonu hizmetleri sunar.",
        metadataBase: new URL(siteConfig.domain),
        openGraph: {
            alternateLocale: en ? 'tr_TR' : 'en_US',
            images: [
                {
                    alt: 'ACW İstanbul',
                    height: 630,
                    url: '/opengraph-image',
                    width: 1200,
                },
            ],
            locale: en ? 'en_US' : 'tr_TR',
            siteName: 'ACW İstanbul',
            type: 'website',
        },
        robots: {
            follow: true,
            googleBot: {
                'follow': true,
                'index': true,
                'max-image-preview': 'large',
            },
            index: true,
        },
        title: {
            default: en
                ? 'ACW İstanbul | Advertising Agency, Social Media Agency, Web Software'
                : 'ACW İstanbul | Reklam Ajansı, Sosyal Medya Ajansı, Web Yazılım',
            template: '%s | ACW İstanbul',
        },
        twitter: {
            card: 'summary_large_image',
            images: ['/opengraph-image'],
            site: '@acwistanbul',
        },
    }
}

export default async function LocaleLayout({
    children,
    params,
}: {
    children: ReactNode
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params
    if (!hasLocale(routing.locales, locale)) notFound()
    setRequestLocale(locale as Locale)
    const t = await getTranslations('common')

    const settings = await getSiteSettings()
    const waNumber = settings.contact.whatsapp.replace(/[^0-9]/g, '')

    return (
        <html
            className={fontSans.variable}
            data-scroll-behavior="smooth"
            lang={locale}>
            <body
                suppressHydrationWarning
                className="bg-paper text-ink-900 flex min-h-dvh flex-col">
                <GoogleConsentDefault />
                <JsonLd data={siteGraph(locale as Locale, settings)} />
                <NextIntlClientProvider>
                    <a
                        className="focus:bg-brand focus:text-ink-900 sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[2000] focus:rounded-lg focus:px-4 focus:py-2 focus:font-semibold"
                        href="#main">
                        {t('skipToContent')}
                    </a>
                    <RouteVisible hidePrefixes={['/blog']}>
                        <SiteHeader socials={settings.socials} />
                    </RouteVisible>
                    <main className="flex-1" id="main" tabIndex={-1}>
                        {children}
                    </main>
                    <RouteVisible hidePrefixes={['/blog']}>
                        <SiteFooter settings={settings} />
                    </RouteVisible>
                    <RouteVisible hidePrefixes={['/blog']}>
                        <FloatingActions waNumber={waNumber} />
                    </RouteVisible>
                    <ChatWidget
                        contactEmail={settings.contact.email}
                        socialUrls={settings.socials.map(s => s.url)}
                    />
                    <CareerModal />
                    <QuoteModal />
                    <CookieConsent />
                </NextIntlClientProvider>
                <Analytics />
            </body>
        </html>
    )
}

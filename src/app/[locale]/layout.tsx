import type { ReactNode } from 'react'

import type { Metadata } from 'next'

import { notFound } from 'next/navigation'

import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'

import { ChatWidget } from '@/components/chatbot/chat-widget'
import { CareerModal } from '@/components/contact/career-modal'
import { QuoteModal } from '@/components/contact/quote-modal'
import { CookieConsent } from '@/components/layout/cookie-consent'
import { FloatingActions } from '@/components/layout/floating-actions'
import { RouteVisible } from '@/components/layout/route-visible'
import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { Analytics } from '@/components/seo/analytics'
import { JsonLd } from '@/components/seo/json-ld'
import { type Locale, routing } from '@/i18n/routing'
import { fontSans } from '@/lib/fonts'
import { siteGraph } from '@/lib/schema'
import { localizedAlternates } from '@/lib/seo'
import { siteConfig } from '@/lib/site-config'
// Site-only styles. Imported here (not the root layout) so Tailwind's preflight
// reset doesn't leak into the Payload admin under (payload)/ and clobber its UI.
import '../globals.css'

export function generateStaticParams() {
    return routing.locales.map(locale => ({ locale }))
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

    return (
        <html
            className={fontSans.variable}
            data-scroll-behavior="smooth"
            lang={locale}>
            <body
                suppressHydrationWarning
                className="bg-paper text-ink-900 flex min-h-dvh flex-col">
                <JsonLd data={siteGraph(locale as Locale)} />
                <NextIntlClientProvider>
                    <RouteVisible hidePrefixes={['/blog']}>
                        <SiteHeader locale={locale as Locale} />
                    </RouteVisible>
                    <main className="flex-1">{children}</main>
                    <RouteVisible hidePrefixes={['/blog']}>
                        <SiteFooter locale={locale as Locale} />
                    </RouteVisible>
                    <RouteVisible hidePrefixes={['/blog']}>
                        <FloatingActions />
                    </RouteVisible>
                    <ChatWidget locale={locale as Locale} />
                    <CareerModal locale={locale as Locale} />
                    <QuoteModal locale={locale as Locale} />
                    <CookieConsent locale={locale as Locale} />
                </NextIntlClientProvider>
                <Analytics />
            </body>
        </html>
    )
}

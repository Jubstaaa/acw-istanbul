import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { notFound } from 'next/navigation'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import { routing, type Locale } from '@/i18n/routing'
import { fontDisplay, fontSans } from '@/lib/fonts'
import { siteConfig } from '@/lib/site-config'
import { localizedAlternates } from '@/lib/seo'
import { siteGraph } from '@/lib/schema'
import { JsonLd } from '@/components/seo/json-ld'
import { GoogleTagManager, GoogleAnalytics } from '@next/third-parties/google'
import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { FloatingActions } from '@/components/layout/floating-actions'
import { CookieConsent } from '@/components/layout/cookie-consent'
import { ChatWidget } from '@/components/chatbot/chat-widget'

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }))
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
        metadataBase: new URL(siteConfig.domain),
        title: {
            default: en
                ? 'ACW İstanbul | Advertising Agency, Social Media Agency, Web Software'
                : 'ACW İstanbul | Reklam Ajansı, Sosyal Medya Ajansı, Web Yazılım',
            template: '%s | ACW İstanbul',
        },
        description: en
            ? 'ACW Advertising Agency in Istanbul offers web software, web design, corporate identity, social media management and film production services with its creative team.'
            : "İstanbul'daki ACW Reklam Ajansı, yaratıcı ekibiyle web yazılım, web tasarım, kurumsal kimlik, sosyal medya yönetimi ve film prodüksiyonu hizmetleri sunar.",
        alternates: localizedAlternates(locale, '/'),
        openGraph: {
            type: 'website',
            siteName: 'ACW İstanbul',
            locale: en ? 'en_US' : 'tr_TR',
            alternateLocale: en ? 'tr_TR' : 'en_US',
            images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'ACW İstanbul' }],
        },
        twitter: {
            card: 'summary_large_image',
            site: '@acwistanbul',
            images: ['/opengraph-image'],
        },
        robots: {
            index: true,
            follow: true,
            googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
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

    const gtmId = process.env.NEXT_PUBLIC_GTM_ID
    const gaId = process.env.NEXT_PUBLIC_GA_ID

    return (
        <html
            lang={locale}
            data-scroll-behavior="smooth"
            className={`${fontDisplay.variable} ${fontSans.variable}`}
        >
            <body className="bg-paper text-ink-900 flex min-h-dvh flex-col">
                <JsonLd data={siteGraph(locale as Locale)} />
                <NextIntlClientProvider>
                    <SiteHeader locale={locale as Locale} />
                    <main className="flex-1">{children}</main>
                    <SiteFooter locale={locale as Locale} />
                    <FloatingActions />
                    <ChatWidget locale={locale as Locale} />
                    <CookieConsent locale={locale as Locale} />
                </NextIntlClientProvider>
                {gtmId && <GoogleTagManager gtmId={gtmId} />}
                {gaId && <GoogleAnalytics gaId={gaId} />}
            </body>
        </html>
    )
}

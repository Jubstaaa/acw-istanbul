import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { notFound } from 'next/navigation'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import { routing, type Locale } from '@/i18n/routing'
import { fontDisplay, fontSans } from '@/lib/fonts'
import { siteConfig } from '@/lib/site-config'
import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }))
}

export const metadata: Metadata = {
    metadataBase: new URL(siteConfig.domain),
    title: {
        default: 'ACW İstanbul Reklam Ajansı | Dijital Pazarlama & Web Yazılım',
        template: '%s | ACW İstanbul',
    },
    description:
        'İstanbul merkezli 360° reklam ajansı. Web tasarım, e-ticaret yazılım, sosyal medya yönetimi, SEO, grafik tasarım ve dijital pazarlama.',
    alternates: { canonical: '/' },
    openGraph: {
        type: 'website',
        siteName: 'ACW İstanbul',
        locale: 'tr_TR',
    },
    robots: { index: true, follow: true },
    icons: { icon: '/media/images/fav.png', apple: '/media/images/fav.png' },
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
        <html lang={locale} className={`${fontDisplay.variable} ${fontSans.variable}`}>
            <body className="bg-paper text-ink-900 flex min-h-dvh flex-col">
                <NextIntlClientProvider>
                    <SiteHeader locale={locale as Locale} />
                    <main className="flex-1">{children}</main>
                    <SiteFooter locale={locale as Locale} />
                </NextIntlClientProvider>
            </body>
        </html>
    )
}

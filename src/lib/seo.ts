import type { Metadata } from 'next'
import { routing, type Locale } from '@/i18n/routing'
import { siteConfig } from '@/lib/site-config'

// Builds a locale-prefixed relative path (as-needed: default locale has no prefix).
export function localizedPath(locale: Locale, path = '/'): string {
    const clean = path.replace(/^\/+/, '')
    const prefix = locale === routing.defaultLocale ? '' : `/${locale}`
    const suffix = clean ? `/${clean}` : ''
    return `${prefix}${suffix}` || '/'
}

// Absolute URL for a localized path (for canonical/JSON-LD absolute fields).
export function absoluteUrl(locale: Locale, path = '/'): string {
    return `${siteConfig.domain}${localizedPath(locale, path)}`
}

// canonical (self) + hreflang alternates for both locales + x-default.
export function localizedAlternates(locale: Locale, path = '/'): Metadata['alternates'] {
    return {
        canonical: localizedPath(locale, path),
        languages: {
            tr: localizedPath('tr', path),
            en: localizedPath('en', path),
            'x-default': localizedPath('tr', path),
        },
    }
}

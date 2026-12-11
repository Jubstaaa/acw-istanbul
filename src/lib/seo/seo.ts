import type { Metadata } from 'next'

import { siteConfig } from '@/content/site-config'
import { type Locale, routing } from '@/i18n/routing'

export function absoluteUrl(locale: Locale, path = '/'): string {
    return `${siteConfig.domain}${localizedPath(locale, path)}`
}

/** Resolves a site path or an absolute (CDN) URL to an absolute URL; absolute input passes through unchanged. */
export function assetUrl(pathOrUrl: string): string {
    return new URL(pathOrUrl, siteConfig.domain).href
}

export function blogAlternates(path: string): Metadata['alternates'] {
    return {
        canonical: localizedPath('tr', path),
        languages: {
            'tr': localizedPath('tr', path),
            'x-default': localizedPath('tr', path),
        },
    }
}

export function localizedAlternates(
    locale: Locale,
    path = '/'
): Metadata['alternates'] {
    return {
        canonical: localizedPath(locale, path),
        languages: {
            'en': localizedPath('en', path),
            'tr': localizedPath('tr', path),
            'x-default': localizedPath('tr', path),
        },
    }
}

export function localizedPath(locale: Locale, path = '/'): string {
    const clean = path.replace(/^\/+/, '')
    const prefix = locale === routing.defaultLocale ? '' : `/${locale}`
    const suffix = clean ? `/${clean}` : ''
    return `${prefix}${suffix}` || '/'
}

export function metaDescription(text: string, max = 155): string {
    const clean = text.replaceAll(/\s+/g, ' ').trim()
    if (clean.length <= max) return clean
    const slice = clean.slice(0, max)
    const space = slice.lastIndexOf(' ')
    const cut = space > 0 ? slice.slice(0, space) : slice
    return `${cut.replace(/[.,;:\s]+$/, '')}…`
}

import type { Metadata } from 'next'

import { type Locale, routing } from '@/i18n/routing'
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

// Collapse whitespace and clamp a meta description to a search-friendly length
// (~155 chars), trimming at a word boundary and adding an ellipsis if cut.
export function metaDescription(text: string, max = 155): string {
    const clean = text.replace(/\s+/g, ' ').trim()
    if (clean.length <= max) return clean
    const slice = clean.slice(0, max)
    const cut = slice.slice(0, slice.lastIndexOf(' '))
    return `${(cut || slice).replace(/[.,;:\s]+$/, '')}…`
}

// canonical (self) + hreflang alternates for both locales + x-default.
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

// Turkish-only content (blog): canonical + hreflang point to TR exclusively.
// No `en` alternate — advertising a non-existent English version misleads crawlers.
export function blogAlternates(path: string): Metadata['alternates'] {
    return {
        canonical: localizedPath('tr', path),
        languages: {
            'tr': localizedPath('tr', path),
            'x-default': localizedPath('tr', path),
        },
    }
}

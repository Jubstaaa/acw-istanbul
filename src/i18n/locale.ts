import { hasLocale } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'

import { routing } from './routing'

export function applyRequestLocale(locale: string) {
    setRequestLocale(
        hasLocale(routing.locales, locale) ? locale : routing.defaultLocale
    )
}

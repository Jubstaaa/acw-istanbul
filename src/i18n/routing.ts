import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
    defaultLocale: 'tr',
    localeDetection: false,
    localePrefix: 'as-needed',
    locales: ['tr', 'en'],
})

export type Locale = (typeof routing.locales)[number]

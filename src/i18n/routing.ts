import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
    locales: ['tr', 'en', 'ru'],
    defaultLocale: 'tr',
    localePrefix: 'as-needed',
    localeDetection: false,
})

export type Locale = (typeof routing.locales)[number]

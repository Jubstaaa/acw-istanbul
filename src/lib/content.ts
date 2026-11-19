import { z } from 'zod'

import data from '@/content/site-content.json'
import type { Locale } from '@/i18n/routing'

const l = z.object({ en: z.string(), tr: z.string() })
const lList = z.object({ en: z.array(z.string()), tr: z.array(z.string()) })
type L = z.infer<typeof l>
type LList = z.infer<typeof lList>

export function pick(value: L | undefined, locale: Locale): string {
    if (!value) return ''
    return value[locale] || value.tr || value.en || ''
}

export function pickList(value: LList | undefined, locale: Locale): string[] {
    if (!value) return []
    const primary = value[locale]
    if (primary && primary.length) return primary
    return value.tr?.length ? value.tr : value.en || []
}

// Validated at build time, so a malformed edit to the JSON fails the build
// instead of rendering empty sections.
export const content = z
    .object({
        about: z.object({ badge: l, paragraphs: lList, title: l }),
        home: z.object({
            philosophyAuthor: z.string(),
            philosophyQuote: l,
            whatWeDoIntro: l,
            whoWeAre: l,
        }),
        privacy: z.object({ html: l, title: l }),
    })
    .parse(data)

export const whatWeDoLeadLines: number[][] = [
    [],
    [],
    [0, 1],
    [0],
    [0],
    [],
    [],
    [0, 3],
]

export function whatWeDoIntroParagraphs(locale: Locale): string[] {
    return pick(content.home.whatWeDoIntro, locale).split('\n\n')
}

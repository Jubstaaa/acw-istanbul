import { z } from 'zod'

export const CONSENT_COOKIE = 'acw_consent'

const storedConsent = z.object({ categories: z.array(z.string()) })

export function acceptedCategories(cookieValue: string | undefined): string[] {
    if (!cookieValue) return []
    try {
        const parsed = storedConsent.safeParse(parseJson(cookieValue))
        return parsed.success ? parsed.data.categories : []
    } catch {
        return []
    }
}

function parseJson(value: string): unknown {
    try {
        return JSON.parse(value)
    } catch {
        return JSON.parse(decodeURIComponent(value))
    }
}

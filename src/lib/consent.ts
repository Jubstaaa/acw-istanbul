import { z } from 'zod'

// Shared by the banner (where vanilla-cookieconsent writes it) and the API
// routes that must not act on a visitor's data without their consent.
export const CONSENT_COOKIE = 'acw_consent'

const storedConsent = z.object({ categories: z.array(z.string()) })

function parseJson(value: string): unknown {
    try {
        return JSON.parse(value)
    } catch {
        return JSON.parse(decodeURIComponent(value))
    }
}

/** Categories the visitor accepted; anything unreadable counts as none. */
export function acceptedCategories(cookieValue: string | undefined): string[] {
    if (!cookieValue) return []
    try {
        const parsed = storedConsent.safeParse(parseJson(cookieValue))
        return parsed.success ? parsed.data.categories : []
    } catch {
        return []
    }
}

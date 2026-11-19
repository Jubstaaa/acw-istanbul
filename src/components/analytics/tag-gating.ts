export type TagName = 'ads' | 'clarity' | 'ga' | 'gtm' | 'meta' | 'yandex'

// GTM is listed under both: it only orchestrates, and the Google tags it may
// fire honour the Consent Mode signals below.
const TAG_CATEGORIES: Record<TagName, readonly string[]> = {
    ads: ['marketing'],
    clarity: ['analytics'],
    ga: ['analytics'],
    gtm: ['analytics', 'marketing'],
    meta: ['marketing'],
    yandex: ['analytics'],
}

export function allowedTags(accepted: readonly string[]): TagName[] {
    return (Object.keys(TAG_CATEGORIES) as TagName[]).filter(tag =>
        TAG_CATEGORIES[tag].some(category => accepted.includes(category))
    )
}

type ConsentSignal = 'denied' | 'granted'

export function googleConsentState(accepted: readonly string[]) {
    const signal = (category: string): ConsentSignal =>
        accepted.includes(category) ? 'granted' : 'denied'
    return {
        ad_personalization: signal('marketing'),
        ad_storage: signal('marketing'),
        ad_user_data: signal('marketing'),
        analytics_storage: signal('analytics'),
    }
}

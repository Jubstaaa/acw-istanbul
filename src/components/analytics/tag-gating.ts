export type TagName = 'ads' | 'clarity' | 'ga' | 'gtm' | 'meta' | 'yandex'

const TAG_CATEGORIES: Record<TagName, readonly string[]> = {
    ads: ['marketing'],
    clarity: ['analytics'],
    ga: ['analytics'],
    gtm: ['analytics', 'marketing'],
    meta: ['marketing'],
    yandex: ['analytics'],
}

type ConsentSignal = 'denied' | 'granted'

export function allowedTags(accepted: readonly string[]): TagName[] {
    return (Object.keys(TAG_CATEGORIES) as TagName[]).filter(tag =>
        TAG_CATEGORIES[tag].some(category => accepted.includes(category))
    )
}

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

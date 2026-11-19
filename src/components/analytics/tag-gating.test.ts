import { describe, expect, test } from 'bun:test'

import { allowedTags, googleConsentState } from './tag-gating'

describe('allowedTags', () => {
    test('loads nothing before a choice or after a reject', () => {
        expect(allowedTags([])).toEqual([])
        expect(allowedTags(['necessary'])).toEqual([])
    })

    test('analytics consent loads only the measurement tags', () => {
        expect(allowedTags(['necessary', 'analytics']).sort()).toEqual([
            'clarity',
            'ga',
            'gtm',
            'yandex',
        ])
    })

    test('marketing consent loads only the advertising tags', () => {
        expect(allowedTags(['necessary', 'marketing']).sort()).toEqual([
            'ads',
            'gtm',
            'meta',
        ])
    })

    test('accepting everything loads every tag', () => {
        expect(
            allowedTags(['necessary', 'analytics', 'marketing']).sort()
        ).toEqual(['ads', 'clarity', 'ga', 'gtm', 'meta', 'yandex'])
    })
})

describe('googleConsentState', () => {
    test('denies every Consent Mode v2 signal by default', () => {
        expect(googleConsentState([])).toEqual({
            ad_personalization: 'denied',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            analytics_storage: 'denied',
        })
    })

    test('analytics consent grants analytics storage only', () => {
        expect(googleConsentState(['analytics'])).toEqual({
            ad_personalization: 'denied',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            analytics_storage: 'granted',
        })
    })

    test('marketing consent grants the three ad signals only', () => {
        expect(googleConsentState(['marketing'])).toEqual({
            ad_personalization: 'granted',
            ad_storage: 'granted',
            ad_user_data: 'granted',
            analytics_storage: 'denied',
        })
    })
})

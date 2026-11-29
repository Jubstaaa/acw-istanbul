import { acceptedCategory } from 'vanilla-cookieconsent'

import type { MetaEventName } from '@/lib/tracking.types'

export function trackAdsConversion() {
    if (typeof window === 'undefined') return

    const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID
    const label = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL
    if (!adsId || !label) return

    window.gtag?.('event', 'conversion', { send_to: `${adsId}/${label}` })
}

export function trackMetaEvent(eventName: MetaEventName) {
    if (typeof window === 'undefined') return
    if (!acceptedCategory('marketing')) return

    const eventId = `${eventName.toLowerCase()}_${crypto.randomUUID()}`

    window.fbq?.('track', eventName, {}, { eventID: eventId })

    void fetch('/api/meta/event', {
        body: JSON.stringify({
            eventId,
            eventName,
            eventSourceUrl: window.location.href,
        }),
        headers: { 'Content-Type': 'application/json' },
        keepalive: true,
        method: 'POST',
    }).catch(() => {})
}

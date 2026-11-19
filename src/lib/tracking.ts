import { acceptedCategory } from 'vanilla-cookieconsent'

import type { MetaEventName } from '@/lib/tracking.types'

export function trackMetaEvent(eventName: MetaEventName) {
    if (typeof window === 'undefined') return
    if (!acceptedCategory('marketing')) return

    const eventId =
        `${eventName.toLowerCase()}_` +
        `${Date.now()}_` +
        `${Math.random().toString(36).slice(2, 10)}`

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

'use client'

import { useSyncExternalStore } from 'react'

import { getUserPreferences, validConsent } from 'vanilla-cookieconsent'

const EVENTS = ['cc:onConsent', 'cc:onChange'] as const

function subscribe(onChange: () => void) {
    for (const event of EVENTS) window.addEventListener(event, onChange)
    return () => {
        for (const event of EVENTS) window.removeEventListener(event, onChange)
    }
}

// A string, so React can compare snapshots by value.
function snapshot() {
    return validConsent()
        ? getUserPreferences().acceptedCategories.join(',')
        : ''
}

/** Categories the visitor has accepted; empty until they choose. */
export function useAcceptedCategories(): string[] {
    const value = useSyncExternalStore(subscribe, snapshot, () => '')
    return value ? value.split(',') : []
}

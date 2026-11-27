'use client'

import { showPreferences } from 'vanilla-cookieconsent'

export function CookieSettingsButton({ label }: { label: string }) {
    return (
        <button
            className="text-brand hover:underline"
            onClick={showPreferences}
            type="button">
            {label}
        </button>
    )
}

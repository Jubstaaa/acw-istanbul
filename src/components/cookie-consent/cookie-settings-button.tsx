'use client'

import { showPreferences } from 'vanilla-cookieconsent'

export function CookieSettingsButton({ label }: { label: string }) {
    return (
        <button
            className="text-brand hover:underline"
            type="button"
            onClick={showPreferences}>
            {label}
        </button>
    )
}

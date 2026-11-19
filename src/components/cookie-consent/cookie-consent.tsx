'use client'

import { useEffect } from 'react'

import { run } from 'vanilla-cookieconsent'

import { cookieConsentConfig } from './cookie-consent-config'

import 'vanilla-cookieconsent/dist/cookieconsent.css'
import './cookie-consent.css'

export function CookieConsent() {
    useEffect(() => {
        void run(cookieConsentConfig)
    }, [])

    return null
}

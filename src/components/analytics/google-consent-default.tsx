import Script from 'next/script'

import { googleConsentState } from './tag-gating'

const CONSENT_DEFAULT = JSON.stringify({
    ...googleConsentState([]),
    wait_for_update: 500,
})

export function GoogleConsentDefault() {
    return (
        // eslint-disable-next-line @next/next/no-before-interactive-script-outside-document -- consent defaults must load before interaction and the App Router has no pages document
        <Script id="google-consent-default" strategy="beforeInteractive">
            {`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('consent','default',${CONSENT_DEFAULT});`}
        </Script>
    )
}

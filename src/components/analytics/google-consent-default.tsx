import Script from 'next/script'

import { googleConsentState } from './tag-gating'

const CONSENT_DEFAULT = JSON.stringify({
    ...googleConsentState([]),
    wait_for_update: 500,
})

// Consent Mode v2 requires the default before any Google tag, on every page
// load; it only queues a command, so it sends nothing on its own.
export function GoogleConsentDefault() {
    return (
        // App Router allows beforeInteractive in a root layout, which is where
        // this renders; the rule predates that and only knows _document.
        // eslint-disable-next-line @next/next/no-before-interactive-script-outside-document
        <Script id="google-consent-default" strategy="beforeInteractive">
            {`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('consent','default',${CONSENT_DEFAULT});`}
        </Script>
    )
}

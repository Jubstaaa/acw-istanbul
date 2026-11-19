'use client'

import Script from 'next/script'

import { GoogleAnalytics, GoogleTagManager } from '@next/third-parties/google'

import { useAcceptedCategories } from '@/components/cookie-consent/use-accepted-categories'

import { allowedTags, googleConsentState } from './tag-gating'

const gtmId = process.env.NEXT_PUBLIC_GTM_ID
const gaId = process.env.NEXT_PUBLIC_GA_ID
const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID
const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID
const yandexId = process.env.NEXT_PUBLIC_YANDEX_METRICA_ID
const fbPixelId = process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID

// Nothing here loads or sets a cookie until the visitor accepts a category in
// the cookie banner. Google tags additionally get Consent Mode v2 signals:
// denied by default (GoogleConsentDefault), then updated from the choice.
export function Analytics() {
    const accepted = useAcceptedCategories()
    const tags = new Set(allowedTags(accepted))
    const consentUpdate = JSON.stringify(googleConsentState(accepted))

    return (
        <>
            {tags.size > 0 && (
                // Rendered before the tags so the update is queued ahead of
                // their config calls. A mounted <Script> never runs again, so
                // the key remounts it when the visitor adds a category.
                <Script
                    key={accepted.join('-')}
                    id={`google-consent-${accepted.join('-')}`}>
                    {`gtag('consent','update',${consentUpdate});`}
                </Script>
            )}
            {gtmId && tags.has('gtm') && <GoogleTagManager gtmId={gtmId} />}
            {gaId && tags.has('ga') && <GoogleAnalytics gaId={gaId} />}
            {adsId && tags.has('ads') && <GoogleAds adsId={adsId} />}
            {clarityId && tags.has('clarity') && (
                <MicrosoftClarity clarityId={clarityId} />
            )}
            {yandexId && tags.has('yandex') && (
                <YandexMetrica yandexId={yandexId} />
            )}
            {fbPixelId && tags.has('meta') && (
                <FacebookPixel pixelId={fbPixelId} />
            )}
        </>
    )
}

function GoogleAds({ adsId }: { adsId: string }) {
    return (
        <>
            <Script
                id="google-ads"
                src={`https://www.googletagmanager.com/gtag/js?id=${adsId}`}
            />
            <Script id="google-ads-config">
                {`gtag('js',new Date());gtag('config','${adsId}');`}
            </Script>
        </>
    )
}

// Clarity, Yandex and Meta wait for lazyOnload so a returning visitor who
// accepted does not pay for them in Total Blocking Time.
function MicrosoftClarity({ clarityId }: { clarityId: string }) {
    return (
        <Script id="ms-clarity" strategy="lazyOnload">
            {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","${clarityId}");`}
        </Script>
    )
}

function YandexMetrica({ yandexId }: { yandexId: string }) {
    return (
        <Script id="yandex-metrica" strategy="lazyOnload">
            {`(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r){return;}}k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym");ym(${yandexId},"init",{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:false});`}
        </Script>
    )
}

// The PageView is mirrored to /api/meta/event for the Conversions API with the
// same event id so Meta can deduplicate the pair.
function FacebookPixel({ pixelId }: { pixelId: string }) {
    return (
        <Script id="facebook-pixel" strategy="lazyOnload">
            {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixelId}');var eventId='pageview_'+Date.now()+'_'+Math.random().toString(36).slice(2);fbq('track','PageView',{}, {eventID:eventId});fetch('/api/meta/event',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({eventName:'PageView',eventId:eventId,eventSourceUrl:window.location.href})}).catch(function(){});`}
        </Script>
    )
}

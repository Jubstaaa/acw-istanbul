import {
    acceptedCategory,
    type CookieConsentConfig,
    eraseCookies,
    type Translation,
} from 'vanilla-cookieconsent'

import { CONSENT_COOKIE } from '@/lib/consent'

// First-party cookies the tags write (mdd is Yandex's). Clearing only reaches
// these; the page reloads on revoke so the running tags stop too.
const CATEGORY_COOKIES = {
    analytics: [/^_ga/, /^_gid/, /^_ym/, /^_cl(ck|sk)$/, /^mdd$/],
    marketing: [/^_fbp/, /^_fbc/, /^_gcl/],
}

// A tag can still write a cookie between the library's clear and the reload,
// so a rejected category's cookies are cleared again on every page load.
function clearRejectedCookies() {
    for (const [category, cookies] of Object.entries(CATEGORY_COOKIES)) {
        if (!acceptedCategory(category)) eraseCookies(cookies)
    }
}

const privacyLink = (href: string, label: string) =>
    `<a href="${href}">${label}</a>`

const tr: Translation = {
    consentModal: {
        acceptAllBtn: 'Kabul et',
        acceptNecessaryBtn: 'Reddet',
        description:
            'Sitemizin çalışması için zorunlu çerezleri kullanıyoruz. İzin verirseniz ziyaretleri ölçmek için analitik, reklamlarımızı ölçmek ve kişiselleştirmek için pazarlama çerezlerini de kullanırız. Tercihinizi istediğiniz zaman sayfanın altındaki “Çerez Tercihleri” bağlantısından değiştirebilirsiniz.',
        footer: privacyLink('/gizlilik-politikasi', 'Gizlilik Politikası'),
        showPreferencesBtn: 'Tercihler',
        title: 'Çerez tercihleriniz',
    },
    preferencesModal: {
        acceptAllBtn: 'Tümünü kabul et',
        acceptNecessaryBtn: 'Tümünü reddet',
        closeIconLabel: 'Kapat',
        savePreferencesBtn: 'Seçimi kaydet',
        sections: [
            {
                description: `Hangi çerez kategorilerine izin verdiğinizi seçebilirsiniz. Ayrıntılar için ${privacyLink('/gizlilik-politikasi', 'Gizlilik Politikası')}.`,
            },
            {
                description:
                    'Sitenin çalışması, form güvenliği ve çerez tercihinizin hatırlanması için gereklidir; kapatılamaz.',
                linkedCategory: 'necessary',
                title: 'Zorunlu çerezler',
            },
            {
                description:
                    'Google Analytics, Yandex Metrica ve Microsoft Clarity ile sitenin nasıl kullanıldığını ölçmemizi sağlar.',
                linkedCategory: 'analytics',
                title: 'Analitik çerezler',
            },
            {
                description:
                    'Google Ads ve Meta (Facebook) Pixel ile reklamlarımızın sonuçlarını ölçmemizi ve size ilgili reklamlar göstermemizi sağlar.',
                linkedCategory: 'marketing',
                title: 'Pazarlama çerezleri',
            },
        ],
        title: 'Çerez tercihleri',
    },
}

const en: Translation = {
    consentModal: {
        acceptAllBtn: 'Accept',
        acceptNecessaryBtn: 'Reject',
        description:
            'We use necessary cookies to run this site. With your permission we also use analytics cookies to measure visits and marketing cookies to measure and personalise our ads. You can change your choice at any time from the “Cookie Preferences” link at the bottom of the page.',
        footer: privacyLink('/en/gizlilik-politikasi', 'Privacy Policy'),
        showPreferencesBtn: 'Preferences',
        title: 'Your cookie choices',
    },
    preferencesModal: {
        acceptAllBtn: 'Accept all',
        acceptNecessaryBtn: 'Reject all',
        closeIconLabel: 'Close',
        savePreferencesBtn: 'Save choices',
        sections: [
            {
                description: `Choose which cookie categories you allow. See our ${privacyLink('/en/gizlilik-politikasi', 'Privacy Policy')} for details.`,
            },
            {
                description:
                    'Required for the site to work, to protect forms and to remember your cookie choice; they cannot be switched off.',
                linkedCategory: 'necessary',
                title: 'Necessary cookies',
            },
            {
                description:
                    'Google Analytics, Yandex Metrica and Microsoft Clarity help us measure how the site is used.',
                linkedCategory: 'analytics',
                title: 'Analytics cookies',
            },
            {
                description:
                    'Google Ads and the Meta (Facebook) Pixel let us measure our ads and show you relevant ones.',
                linkedCategory: 'marketing',
                title: 'Marketing cookies',
            },
        ],
        title: 'Cookie preferences',
    },
}

export const cookieConsentConfig: CookieConsentConfig = {
    categories: {
        analytics: {
            autoClear: {
                cookies: CATEGORY_COOKIES.analytics.map(name => ({ name })),
                reloadPage: true,
            },
        },
        marketing: {
            autoClear: {
                cookies: CATEGORY_COOKIES.marketing.map(name => ({ name })),
                reloadPage: true,
            },
        },
        necessary: { enabled: true, readOnly: true },
    },
    cookie: { name: CONSENT_COOKIE },
    guiOptions: {
        consentModal: {
            equalWeightButtons: true,
            layout: 'box',
            position: 'bottom left',
        },
        preferencesModal: { equalWeightButtons: true, layout: 'box' },
    },
    language: {
        autoDetect: 'document',
        default: 'tr',
        translations: { en, tr },
    },
    // Tags are rendered by components/analytics from the accepted categories,
    // not by rewriting <script type="text/plain"> tags.
    manageScriptTags: false,
    onConsent: clearRejectedCookies,
}

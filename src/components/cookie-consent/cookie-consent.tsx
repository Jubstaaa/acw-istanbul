'use client'

import { useEffect, useState } from 'react'

import { useLocale } from 'next-intl'

import { Button } from '@/components/ui/button'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'

const COOKIE_KEY = 'acw-cookie-consent'

const copy = {
    accept: { en: 'Got it', tr: 'Tamam' },
    message: {
        en: 'We use cookies to give you the best experience on our site. By entering this site you accept the use of cookies.',
        tr: 'Sitemizden en iyi şekilde faydalanabilmeniz için çerezler kullanılmaktadır. Bu siteye giriş yaparak çerez kullanımını kabul etmiş sayılıyorsunuz.',
    },
    more: { en: 'Learn more', tr: 'Daha fazla bilgi' },
}

export function CookieConsent() {
    const locale = useLocale() as Locale
    const [show, setShow] = useState(false)

    useEffect(() => {
        const check = () => {
            if (!localStorage.getItem(COOKIE_KEY)) setShow(true)
        }
        check()
    }, [])

    if (!show) return null

    const accept = () => {
        localStorage.setItem(COOKIE_KEY, '1')
        setShow(false)
    }

    return (
        <div className="fixed inset-x-0 bottom-0 z-[1000] bg-white px-4 py-3 text-xs text-black shadow-[0_-2px_10px_rgba(0,0,0,0.15)] sm:px-8">
            <div className="mx-auto flex max-w-6xl items-center gap-3 sm:gap-4">
                {/* Kept compact on purpose: it mounts after hydration, and as the
                    largest text block it used to become the LCP element. */}
                <p className="flex-1 leading-snug">
                    {copy.message[locale]}{' '}
                    <Link
                        className="underline hover:no-underline"
                        href="/gizlilik-politikasi">
                        {copy.more[locale]}
                    </Link>
                </p>
                <Button
                    className="shrink-0 rounded-md bg-[#2b6000] text-white hover:bg-[#234f00] focus-visible:outline-[#2b6000]"
                    size="sm"
                    onClick={accept}>
                    {copy.accept[locale]}
                </Button>
            </div>
        </div>
    )
}

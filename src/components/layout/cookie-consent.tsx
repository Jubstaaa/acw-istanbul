'use client'

import { useEffect, useState } from 'react'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { Button } from '@/components/ui/button'

const KEY = 'acw-cookie-consent'

const t = {
    message: {
        tr: 'Sitemizden en iyi şekilde faydalanabilmeniz için çerezler kullanılmaktadır. Bu siteye giriş yaparak çerez kullanımını kabul etmiş sayılıyorsunuz.',
        en: 'We use cookies to give you the best experience on our site. By entering this site you accept the use of cookies.',
    },
    more: { tr: 'Daha fazla bilgi', en: 'Learn more' },
    accept: { tr: 'Tamam', en: 'Got it' },
}

export function CookieConsent({ locale }: { locale: Locale }) {
    const [show, setShow] = useState(false)

    useEffect(() => {
        const check = () => {
            if (!localStorage.getItem(KEY)) setShow(true)
        }
        check()
    }, [])

    if (!show) return null

    const accept = () => {
        localStorage.setItem(KEY, '1')
        setShow(false)
    }

    return (
        <div className="fixed inset-x-0 bottom-0 z-[1000] bg-white px-4 py-4 text-sm text-black shadow-[0_-2px_10px_rgba(0,0,0,0.15)] sm:px-8">
            <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 sm:flex-row">
                <p className="flex-1 leading-relaxed">
                    {t.message[locale]}{' '}
                    <Link href="/gizlilik-politikasi" className="underline hover:no-underline">
                        {t.more[locale]}
                    </Link>
                </p>
                <Button
                    onClick={accept}
                    size="sm"
                    className="shrink-0 rounded-md bg-[#2b6000] text-white hover:bg-[#234f00] focus-visible:outline-[#2b6000]"
                >
                    {t.accept[locale]}
                </Button>
            </div>
        </div>
    )
}

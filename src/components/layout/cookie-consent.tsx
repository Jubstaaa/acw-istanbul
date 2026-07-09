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
        <div className="fixed inset-x-0 bottom-0 z-[60] p-4">
            <div className="border-ink-800 bg-ink-950/95 mx-auto flex max-w-4xl flex-col items-center gap-4 rounded-2xl border p-5 text-sm text-ink-200 shadow-2xl backdrop-blur sm:flex-row md:p-6">
                <p className="flex-1 leading-relaxed">
                    {t.message[locale]}{' '}
                    <Link href="/gizlilik-politikasi" className="text-brand font-semibold underline">
                        {t.more[locale]}
                    </Link>
                </p>
                <Button onClick={accept} size="sm" className="shrink-0">
                    {t.accept[locale]}
                </Button>
            </div>
        </div>
    )
}

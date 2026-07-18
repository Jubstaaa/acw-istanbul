'use client'

import { useEffect } from 'react'
import { useRouter } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'

export function CareersRedirect({ locale }: { locale: Locale }) {
    const router = useRouter()

    useEffect(() => {
        // Land on the homepage, then flip the hash so the global career popup opens.
        router.replace('/', { locale })
        const id = setTimeout(() => {
            window.location.hash = 'insan-kaynaklari'
        }, 50)
        return () => clearTimeout(id)
    }, [router, locale])

    return null
}

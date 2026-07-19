'use client'

import type { ReactNode } from 'react'

import { usePathname } from '@/i18n/navigation'

// The blog section reproduces the old WordPress theme's own chrome (yellow
// topbar + yellow copyright footer), so the main site header/footer/floating
// buttons are hidden there. `usePathname` from the localized navigation strips
// the locale prefix, so blog routes read as `/blog...`.
export function RouteVisible({
    children,
    hidePrefixes,
}: {
    children: ReactNode
    hidePrefixes: string[]
}) {
    const pathname = usePathname()
    if (hidePrefixes.some(p => pathname === p || pathname.startsWith(`${p}/`)))
        return null
    return <>{children}</>
}

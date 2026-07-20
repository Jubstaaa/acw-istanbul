'use client'

import type { ReactNode } from 'react'

import { usePathname } from '@/i18n/navigation'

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

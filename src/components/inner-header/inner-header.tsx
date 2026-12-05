'use client'

import { useEffect, useState } from 'react'

import { InnerNavDesktop } from './inner-nav-desktop'
import { InnerNavMobile } from './inner-nav-mobile'

export function InnerHeader() {
    const [mobileOpen, setMobileOpen] = useState(false)
    const [mobileServicesOpen, setMobileServicesOpen] = useState(false)

    useEffect(() => {
        document.body.style.overflow = mobileOpen ? 'hidden' : ''
        return () => {
            document.body.style.overflow = ''
        }
    }, [mobileOpen])

    useEffect(() => {
        if (!mobileOpen) return
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setMobileOpen(false)
        }
        window.addEventListener('keydown', onKeyDown)
        return () => {
            window.removeEventListener('keydown', onKeyDown)
        }
    }, [mobileOpen])

    return (
        <header className="fixed inset-x-0 top-0 z-[100] bg-black">
            <InnerNavDesktop
                mobileOpen={mobileOpen}
                onOpenMobile={() => {
                    setMobileOpen(true)
                }}
            />
            <InnerNavMobile
                onClose={() => {
                    setMobileOpen(false)
                }}
                onToggleServices={() => {
                    setMobileServicesOpen(v => !v)
                }}
                open={mobileOpen}
                servicesOpen={mobileServicesOpen}
            />
        </header>
    )
}

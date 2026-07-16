import type { ReactNode } from 'react'
import type { Metadata, Viewport } from 'next'
import { siteConfig } from '@/lib/site-config'
import './globals.css'

export const metadata: Metadata = {
    metadataBase: new URL(siteConfig.domain),
}

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
}

export default function RootLayout({ children }: { children: ReactNode }) {
    return children
}

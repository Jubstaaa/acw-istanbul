import type { ReactNode } from 'react'

import type { Metadata, Viewport } from 'next'

import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
    metadataBase: new URL(siteConfig.domain),
}

export const viewport: Viewport = {
    initialScale: 1,
    maximumScale: 1,
    width: 'device-width',
}

export default function RootLayout({ children }: { children: ReactNode }) {
    return children
}

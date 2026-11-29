import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'

import { siteConfig } from '@/content/site-config'

export const metadata: Metadata = {
    metadataBase: new URL(siteConfig.domain),
}

export const viewport: Viewport = {
    initialScale: 1,
    width: 'device-width',
}

export default function RootLayout({ children }: { children: ReactNode }) {
    return children
}

import type { ReactNode } from 'react'

import { setRequestLocale } from 'next-intl/server'

import { BlogFooter } from '@/components/blog-footer/blog-footer'
import { BlogTopbar } from '@/components/blog-topbar/blog-topbar'
import type { Locale } from '@/i18n/routing'

export default async function BlogLayout({
    children,
    params,
}: {
    children: ReactNode
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params
    setRequestLocale(locale as Locale)

    return (
        <div className="text-ink-900 relative flex min-h-dvh flex-col overflow-hidden bg-white">
            <ul
                aria-hidden="true"
                className="blog-circles pointer-events-none absolute inset-0 z-0">
                {Array.from({ length: 10 }).map((_, i) => (
                    <li key={i} />
                ))}
            </ul>
            <div className="relative z-10 flex min-h-dvh flex-col">
                <BlogTopbar />
                <main className="flex-1">{children}</main>
                <BlogFooter />
            </div>
        </div>
    )
}

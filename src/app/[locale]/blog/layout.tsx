import type { ReactNode } from 'react'

import { BlogFooter } from '@/app/[locale]/blog/_components/blog-footer'
import { BlogTopbar } from '@/app/[locale]/blog/_components/blog-topbar'
import { applyRequestLocale } from '@/i18n/locale'

export default async function BlogLayout({
    children,
    params,
}: {
    children: ReactNode
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params
    applyRequestLocale(locale)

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
                <div className="flex-1">{children}</div>
                <BlogFooter />
            </div>
        </div>
    )
}

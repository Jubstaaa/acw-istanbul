import type { ReactNode } from 'react'

import { getLocale } from 'next-intl/server'

import { BlogFooter } from '@/components/blog-footer/blog-footer'
import { BlogTopbar } from '@/components/blog-topbar/blog-topbar'
import type { Locale } from '@/i18n/routing'

// Legacy blog is a light WordPress theme with its own chrome and the floating
// "circles2" decoration rising behind the content. The nested layout swaps the
// dark site shell for a white one on every /blog route.
export default async function BlogLayout({
    children,
}: {
    children: ReactNode
}) {
    const locale = (await getLocale()) as Locale
    return (
        <div className="relative flex min-h-dvh flex-col overflow-hidden bg-white text-[#231f20]">
            <ul
                aria-hidden="true"
                className="blog-circles pointer-events-none absolute inset-0 z-0">
                {Array.from({ length: 10 }).map((_, i) => (
                    <li key={i} />
                ))}
            </ul>
            <div className="relative z-10 flex min-h-dvh flex-col">
                <BlogTopbar locale={locale} />
                <main className="flex-1">{children}</main>
                <BlogFooter />
            </div>
        </div>
    )
}

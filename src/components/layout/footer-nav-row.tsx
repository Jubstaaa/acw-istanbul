'use client'

import { usePathname } from '@/i18n/navigation'
import { Link } from '@/i18n/navigation'

interface FooterNavRowProps {
    links: { href: string; label: string; external?: boolean; modal?: string }[]
}

// Legacy footers differ: inner pages render the link row (SUNUM KATALOĞU |
// HEMEN TEKLİF AL | ...), the homepage footer does not.
export function FooterNavRow({ links }: FooterNavRowProps) {
    const pathname = usePathname()
    if (pathname === '/') return null

    return (
        <nav className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] font-semibold tracking-wide uppercase">
            {links.map((item, i) => (
                <span key={item.href} className="flex items-center gap-x-3">
                    {i > 0 && (
                        <span className="text-[#444]" aria-hidden="true">
                            |
                        </span>
                    )}
                    {item.external ? (
                        <a href={item.href} target="_blank" rel="noopener noreferrer" className="hover:text-brand">
                            {item.label}
                        </a>
                    ) : item.modal ? (
                        <button type="button" data-modal={item.modal} className="uppercase hover:text-brand">
                            {item.label}
                        </button>
                    ) : (
                        <Link href={item.href} className="hover:text-brand">
                            {item.label}
                        </Link>
                    )}
                </span>
            ))}
        </nav>
    )
}

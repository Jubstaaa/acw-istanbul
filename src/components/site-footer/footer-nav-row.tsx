'use client'

import { Link, usePathname } from '@/i18n/navigation'

import type { FooterNavRowProps } from './site-footer.types'

export function FooterNavRow({ links }: FooterNavRowProps) {
    const pathname = usePathname()
    if (pathname === '/') return null

    return (
        <nav className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] font-semibold tracking-wide uppercase">
            {links.map((item, i) => (
                <span className="flex items-center gap-x-3" key={item.href}>
                    {i > 0 && (
                        <span aria-hidden="true" className="text-[#444]">
                            |
                        </span>
                    )}
                    {item.external ? (
                        <a
                            className="hover:text-brand"
                            href={item.href}
                            rel="noopener noreferrer"
                            target="_blank">
                            {item.label}
                        </a>
                    ) : item.modal ? (
                        <button
                            className="hover:text-brand uppercase"
                            data-modal={item.modal}
                            type="button">
                            {item.label}
                        </button>
                    ) : (
                        <Link className="hover:text-brand" href={item.href}>
                            {item.label}
                        </Link>
                    )}
                </span>
            ))}
        </nav>
    )
}

'use client'

import { useLocale } from 'next-intl'

import type { Locale } from '@/i18n/routing'

import { Link, usePathname } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

const LANGUAGES: { code: Locale; title: string }[] = [
    { code: 'tr', title: 'Türkçe' },
    { code: 'en', title: 'English' },
]

export function LocaleSwitch({
    className,
    inactiveClassName,
    separatorClassName,
    titled = false,
}: {
    className: string
    inactiveClassName: string
    separatorClassName: string
    titled?: boolean
}) {
    const locale = useLocale()
    const pathname = usePathname()

    return (
        <div className={className}>
            {LANGUAGES.map((language, index) => (
                <span className="contents" key={language.code}>
                    {index > 0 && <span className={separatorClassName}>|</span>}
                    <Link
                        aria-current={
                            locale === language.code ? 'true' : undefined
                        }
                        className={cn(
                            locale === language.code
                                ? 'text-brand'
                                : inactiveClassName
                        )}
                        href={pathname}
                        locale={language.code}
                        replace
                        title={titled ? language.title : undefined}>
                        {language.code.toUpperCase()}
                    </Link>
                </span>
            ))}
        </div>
    )
}

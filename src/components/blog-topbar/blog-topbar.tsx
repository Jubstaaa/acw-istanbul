import Image from 'next/image'

import { faChevronLeft } from '@fortawesome/free-solid-svg-icons'

import { FaIcon } from '@/components/ui/fa-icon'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'

export function BlogTopbar({ locale }: { locale: Locale }) {
    const home = locale === 'en' ? 'Home' : 'Ana Sayfa'
    return (
        <div className="bg-brand">
            <div className="relative container mx-auto flex items-center justify-center px-4 py-3">
                <Link
                    className="text-ink-900 border-ink-900/60 hover:bg-ink-900 hover:text-brand absolute left-4 inline-flex items-center gap-1 rounded-lg border-2 px-3 py-[5px] text-sm font-semibold transition-colors"
                    href="/">
                    <FaIcon className="size-4" icon={faChevronLeft} />
                    {home}
                </Link>

                <Link aria-label="Blog" className="shrink-0 py-2" href="/blog">
                    <Image
                        priority
                        alt="ACW İstanbul"
                        className="h-10 w-auto md:h-12"
                        height={56}
                        src="/assets/images/cropped-logo-transparent-1.png"
                        width={168}
                    />
                </Link>
            </div>
        </div>
    )
}

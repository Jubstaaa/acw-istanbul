import Image from 'next/image'

import {
    faChevronLeft,
    faMagnifyingGlass,
} from '@fortawesome/free-solid-svg-icons'

import { FaIcon } from '@/components/ui/fa-icon'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'

// Legacy blog #topbar — solid yellow bar: "‹ Ana Sayfa" pill on the left,
// centered dark ACW logo, a search form on the right (GET ?s= to /blog).
export function BlogTopbar({ locale }: { locale: Locale }) {
    const home = locale === 'en' ? 'Home' : 'Ana Sayfa'
    return (
        <div className="bg-[#ffe900]">
            <div className="container-x mx-auto flex items-center justify-between gap-4 px-4 py-3">
                <Link
                    className="inline-flex items-center gap-1 border-2 border-[#1a181894] px-3 py-[5px] text-sm font-semibold text-[#1a1818] transition-colors hover:bg-[#1a1818] hover:text-[#ffe900]"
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

                <form
                    action={`/${locale}/blog/ara`}
                    className="flex items-stretch"
                    method="get">
                    <input
                        aria-label={locale === 'en' ? 'Search' : 'Ara'}
                        className="w-24 border-2 border-r-0 border-[#1a181894] bg-transparent px-2 py-1 text-sm text-[#1a1818] outline-none placeholder:text-[#1a181880] focus:w-40 md:w-40 md:focus:w-52"
                        name="s"
                        placeholder={locale === 'en' ? 'Search...' : 'Ara...'}
                        type="search"
                    />
                    <button
                        aria-label={locale === 'en' ? 'Search' : 'Ara'}
                        className="grid place-items-center border-2 border-[#1a181894] bg-[#ffe900] px-2 text-[#1a1818] transition-colors hover:bg-[#1a1818] hover:text-[#ffe900]"
                        type="submit">
                        <FaIcon className="size-4" icon={faMagnifyingGlass} />
                    </button>
                </form>
            </div>
        </div>
    )
}

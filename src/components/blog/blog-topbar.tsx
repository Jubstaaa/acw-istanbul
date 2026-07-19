import Image from 'next/image'
import { faChevronLeft, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { FaIcon } from '@/components/ui/fa-icon'

// Legacy blog #topbar — solid yellow bar: "‹ Ana Sayfa" pill on the left,
// centered dark ACW logo, a search form on the right (GET ?s= to /blog).
export function BlogTopbar({ locale }: { locale: Locale }) {
    const home = locale === 'en' ? 'Home' : 'Ana Sayfa'
    return (
        <div className="bg-[#ffe900]">
            <div className="mx-auto flex container-x items-center justify-between gap-4 px-4 py-3">
                <Link
                    href="/"
                    className="inline-flex items-center gap-1 border-2 border-[#1a181894] px-3 py-[5px] text-sm font-semibold text-[#1a1818] transition-colors hover:bg-[#1a1818] hover:text-[#ffe900]"
                >
                    <FaIcon icon={faChevronLeft} className="size-4" />
                    {home}
                </Link>

                <Link href="/blog" aria-label="Blog" className="shrink-0 py-2">
                    <Image
                        src="/assets/images/cropped-logo-transparent-1.png"
                        alt="ACW İstanbul"
                        width={168}
                        height={56}
                        priority
                        className="h-10 w-auto md:h-12"
                    />
                </Link>

                <form action={`/${locale}/blog/ara`} method="get" className="flex items-stretch">
                    <input
                        type="search"
                        name="s"
                        aria-label={locale === 'en' ? 'Search' : 'Ara'}
                        className="w-24 border-2 border-r-0 border-[#1a181894] bg-transparent px-2 py-1 text-sm text-[#1a1818] outline-none placeholder:text-[#1a181880] focus:w-40 md:w-40 md:focus:w-52"
                        placeholder={locale === 'en' ? 'Search...' : 'Ara...'}
                    />
                    <button
                        type="submit"
                        aria-label={locale === 'en' ? 'Search' : 'Ara'}
                        className="grid place-items-center border-2 border-[#1a181894] bg-[#ffe900] px-2 text-[#1a1818] transition-colors hover:bg-[#1a1818] hover:text-[#ffe900]"
                    >
                        <FaIcon icon={faMagnifyingGlass} className="size-4" />
                    </button>
                </form>
            </div>
        </div>
    )
}

'use client'

import { useState } from 'react'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import type { Locale } from '@/i18n/routing'
import { FaIcon } from '@/components/ui/fa-icon'

// Header (BlogTopbar) search box — pure client, no URL/search params: submitting
// dispatches a `blogsearch` window event that BlogSearch (on the blog list) picks
// up and runs entirely in the browser.
export function BlogSearchInput({ locale }: { locale: Locale }) {
    const [q, setQ] = useState('')
    return (
        <form
            onSubmit={(e) => {
                e.preventDefault()
                window.dispatchEvent(new CustomEvent('blogsearch', { detail: q.trim() }))
            }}
            className="flex items-stretch"
        >
            <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                aria-label={locale === 'en' ? 'Search' : 'Ara'}
                placeholder={locale === 'en' ? 'Search...' : 'Ara...'}
                className="w-24 border-2 border-r-0 border-[#1a181894] bg-transparent px-2 py-1 text-sm text-[#1a1818] outline-none placeholder:text-[#1a181880] focus:w-40 md:w-40 md:focus:w-52"
            />
            <button
                type="submit"
                aria-label={locale === 'en' ? 'Search' : 'Ara'}
                className="grid place-items-center border-2 border-[#1a181894] bg-[#feec00] px-2 text-[#1a1818] transition-colors hover:bg-[#1a1818] hover:text-[#feec00]"
            >
                <FaIcon icon={faMagnifyingGlass} className="size-4" />
            </button>
        </form>
    )
}

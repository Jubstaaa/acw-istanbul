import {
    faFacebookF,
    faLinkedinIn,
    faPinterestP,
    faXTwitter,
} from '@fortawesome/free-brands-svg-icons'
import { faEnvelope } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

import type { Locale } from '@/i18n/routing'

// Legacy .mn-social-bottom — 30px yellow round share buttons after the article.
export function PostShare({ locale, url }: { locale: Locale; url: string }) {
    const e = encodeURIComponent(url)
    const links = [
        {
            href: `https://www.facebook.com/sharer/sharer.php?u=${e}`,
            icon: faFacebookF,
            key: 'facebook',
        },
        {
            href: `https://twitter.com/intent/tweet?url=${e}`,
            icon: faXTwitter,
            key: 'twitter',
        },
        {
            href: `https://www.linkedin.com/shareArticle?mini=true&url=${e}`,
            icon: faLinkedinIn,
            key: 'linkedin',
        },
        {
            href: `https://pinterest.com/pin/create/button/?url=${e}`,
            icon: faPinterestP,
            key: 'pinterest',
        },
    ]

    return (
        <div className="flex items-center gap-3">
            <span className="text-[13px] text-[#666]">
                {locale === 'en'
                    ? 'Share Our Article'
                    : 'Makalemizi Paylaşabilirsiniz'}
            </span>
            <div className="flex items-center gap-1.5">
                {links.map(({ href, icon, key }) => (
                    <a
                        key={key}
                        aria-label={key}
                        className="grid size-[30px] place-items-center rounded-full bg-[#ffe900] text-[#1a1818] transition-colors hover:bg-[#1d2327] hover:text-[#ffe900]"
                        href={href}
                        rel="noopener noreferrer"
                        target="_blank">
                        <FontAwesomeIcon className="size-3.5!" icon={icon} />
                    </a>
                ))}
                <a
                    aria-label="email"
                    className="grid size-[30px] place-items-center rounded-full bg-[#ffe900] text-[#1a1818] transition-colors hover:bg-[#1d2327] hover:text-[#ffe900]"
                    href={`mailto:?body=${e}`}>
                    <FontAwesomeIcon className="size-3.5!" icon={faEnvelope} />
                </a>
            </div>
        </div>
    )
}

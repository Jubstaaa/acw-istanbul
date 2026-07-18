import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFacebookF, faXTwitter, faLinkedinIn, faPinterestP } from '@fortawesome/free-brands-svg-icons'
import { faEnvelope } from '@fortawesome/free-solid-svg-icons'
import type { Locale } from '@/i18n/routing'

// Legacy .mn-social-bottom — 30px yellow round share buttons after the article.
export function PostShare({ url, locale }: { url: string; locale: Locale }) {
    const e = encodeURIComponent(url)
    const links = [
        { key: 'facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${e}`, icon: faFacebookF },
        { key: 'twitter', href: `https://twitter.com/intent/tweet?url=${e}`, icon: faXTwitter },
        { key: 'linkedin', href: `https://www.linkedin.com/shareArticle?mini=true&url=${e}`, icon: faLinkedinIn },
        { key: 'pinterest', href: `https://pinterest.com/pin/create/button/?url=${e}`, icon: faPinterestP },
    ]

    return (
        <div className="flex items-center gap-3">
            <span className="text-[13px] text-[#666]">
                {locale === 'en' ? 'Share Our Article' : 'Makalemizi Paylaşabilirsiniz'}
            </span>
            <div className="flex items-center gap-1.5">
                {links.map(({ key, href, icon }) => (
                    <a
                        key={key}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={key}
                        className="grid size-[30px] place-items-center rounded-full bg-[#feec00] text-[#1a1818] transition-colors hover:bg-[#1d2327] hover:text-[#feec00]"
                    >
                        <FontAwesomeIcon icon={icon} className="size-3.5!" />
                    </a>
                ))}
                <a
                    href={`mailto:?body=${e}`}
                    aria-label="email"
                    className="grid size-[30px] place-items-center rounded-full bg-[#feec00] text-[#1a1818] transition-colors hover:bg-[#1d2327] hover:text-[#feec00]"
                >
                    <FontAwesomeIcon icon={faEnvelope} className="size-3.5!" />
                </a>
            </div>
        </div>
    )
}

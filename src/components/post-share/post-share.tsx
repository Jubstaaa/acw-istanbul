import {
    faFacebookF,
    faLinkedinIn,
    faPinterestP,
    faXTwitter,
} from '@fortawesome/free-brands-svg-icons'
import { faEnvelope } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { getTranslations } from 'next-intl/server'

import type { PostShareProps } from './post-share.types'

export async function PostShare({ url }: PostShareProps) {
    const t = await getTranslations('blog')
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
            <span className="text-ink-400 text-sm">{t('share')}</span>
            <div className="flex items-center gap-1.5">
                {links.map(({ href, icon, key }) => (
                    <a
                        key={key}
                        aria-label={key}
                        className="bg-brand text-ink-900 hover:bg-ink-900 hover:text-brand grid size-[30px] place-items-center rounded-full transition-colors"
                        href={href}
                        rel="noopener noreferrer"
                        target="_blank">
                        <FontAwesomeIcon className="size-3.5!" icon={icon} />
                    </a>
                ))}
                <a
                    aria-label="email"
                    className="bg-brand text-ink-900 hover:bg-ink-900 hover:text-brand grid size-[30px] place-items-center rounded-full transition-colors"
                    href={`mailto:?body=${e}`}>
                    <FontAwesomeIcon className="size-3.5!" icon={faEnvelope} />
                </a>
            </div>
        </div>
    )
}

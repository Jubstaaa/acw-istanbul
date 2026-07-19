import { siteConfig } from '@/lib/site-config'

export interface ContactSocial {
    href: string
    img: string
    key: string
}

export const contactSocials: ContactSocial[] = [
    {
        href: siteConfig.socials.facebook,
        img: '/assets/images/facebook.png',
        key: 'facebook',
    },
    {
        href: siteConfig.socials.twitter,
        img: '/assets/images/twitter.png',
        key: 'twitter',
    },
    {
        href: siteConfig.socials.instagram,
        img: '/assets/images/instagram.png',
        key: 'instagram',
    },
    {
        href: siteConfig.socials.linkedin,
        img: '/assets/images/linkedin.png',
        key: 'linkedin',
    },
    {
        href: siteConfig.socials.youtube,
        img: '/assets/images/youtube.png',
        key: 'youtube',
    },
    {
        href: siteConfig.socials.pinterest,
        img: '/assets/images/pinterest.png',
        key: 'pinterest',
    },
    {
        href: siteConfig.socials.behance,
        img: '/assets/images/Be.png',
        key: 'behance',
    },
    {
        href: 'https://vimeo.com/manage/videos',
        img: '/assets/images/Vkontakte.png',
        key: 'vimeo',
    },
]

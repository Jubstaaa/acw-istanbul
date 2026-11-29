import type { Locale } from '@/i18n/routing'
import type { SiteSettings } from '@/lib/cms/cms'

import { siteConfig } from '@/content/site-config'
import { absoluteUrl } from '@/lib/seo/seo'

const LOGO =
    'https://acw.fra1.cdn.digitaloceanspaces.com/static/media/images/logo.webp'

function socialSameAs(settings: SiteSettings) {
    return settings.socials
        .map(s => s.url)
        .filter(url => url.startsWith('http'))
}

const ORG_ID = `${siteConfig.domain}/#organization`
const WEBSITE_ID = `${siteConfig.domain}/#website`

interface ArticleInput {
    cover?: null | string | undefined
    date: string
    description: string
    locale: Locale
    modified?: string | undefined
    slug: string
    title: string
}

interface Crumb {
    name: string
    path: string
}

interface TeamMember {
    name: string
    photo: null | string
    role: string
}

export function blogListSchema(
    locale: Locale,
    posts: { slug: string; title: string }[]
) {
    return {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        'isPartOf': { '@id': WEBSITE_ID },
        'mainEntity': {
            '@type': 'ItemList',
            'itemListElement': posts.map((p, i) => ({
                '@type': 'ListItem',
                'name': p.title,
                'position': i + 1,
                'url': absoluteUrl(locale, `/blog/${p.slug}`),
            })),
        },
        'name': 'Blog',
        'url': absoluteUrl(locale, '/blog'),
    }
}

export function blogPostingSchema(post: ArticleInput) {
    const url = absoluteUrl(post.locale, `/blog/${post.slug}`)
    return {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        'author': {
            '@type': 'Organization',
            'name': siteConfig.legalName,
            'url': siteConfig.domain,
        },
        'dateModified': post.modified || post.date,
        'datePublished': post.date,
        'description': post.description,
        'headline': post.title,
        'image': post.cover ? `${siteConfig.domain}${post.cover}` : LOGO,
        'inLanguage': post.locale,
        'mainEntityOfPage': { '@id': url, '@type': 'WebPage' },
        'publisher': {
            '@type': 'Organization',
            'logo': { '@type': 'ImageObject', 'url': LOGO },
            'name': siteConfig.legalName,
        },
    }
}

export function breadcrumbSchema(locale: Locale, crumbs: Crumb[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': crumbs.map((c, i) => ({
            '@type': 'ListItem',
            'item': absoluteUrl(locale, c.path),
            'name': c.name,
            'position': i + 1,
        })),
    }
}

export function faqPageSchema(items: { a: string; q: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': items.map(f => ({
            '@type': 'Question',
            'acceptedAnswer': { '@type': 'Answer', 'text': f.a },
            'name': f.q,
        })),
    }
}

export function serviceSchema(
    locale: Locale,
    opts: { description: string; name: string; slug: string }
) {
    return {
        '@context': 'https://schema.org',
        '@type': 'Service',
        'areaServed': { '@type': 'Country', 'name': 'Türkiye' },
        'description': opts.description,
        'name': opts.name,
        'provider': { '@id': ORG_ID },
        'serviceType': opts.name,
        'url': absoluteUrl(locale, `/${opts.slug}`),
    }
}

export function siteGraph(locale: Locale, settings: SiteSettings) {
    return {
        '@context': 'https://schema.org',
        '@graph': [
            organizationSchema(settings),
            localBusinessSchema(settings),
            websiteSchema(locale),
        ],
    }
}

export function teamSchema(members: TeamMember[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        'itemListElement': members.map((m, i) => ({
            '@type': 'ListItem',
            'item': {
                '@type': 'Person',
                ...(m.photo ? { image: `${siteConfig.domain}${m.photo}` } : {}),
                'jobTitle': m.role,
                'name': m.name,
                'worksFor': { '@id': ORG_ID },
            },
            'position': i + 1,
        })),
    }
}

export function videoSchema(opts: {
    contentUrl: string
    description: string
    name: string
    thumbnail: string
    uploadDate: string
}) {
    return {
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        'contentUrl': `${siteConfig.domain}${opts.contentUrl}`,
        'description': opts.description,
        'name': opts.name,
        'publisher': { '@id': ORG_ID },
        'thumbnailUrl': `${siteConfig.domain}${opts.thumbnail}`,
        'uploadDate': opts.uploadDate,
    }
}

function localBusinessSchema(settings: SiteSettings) {
    return {
        '@id': `${siteConfig.domain}/#localbusiness`,
        '@type': 'ProfessionalService',
        'address': {
            '@type': 'PostalAddress',
            'addressCountry': 'TR',
            'addressLocality': 'İstanbul',
            'addressRegion': 'İstanbul',
            'streetAddress': settings.contact.address,
        },
        'email': settings.contact.email,
        'geo': {
            '@type': 'GeoCoordinates',
            'latitude': settings.contact.mapLat,
            'longitude': settings.contact.mapLng,
        },
        'image': LOGO,
        'name': siteConfig.legalName,
        'openingHoursSpecification': {
            '@type': 'OpeningHoursSpecification',
            'closes': '18:00',
            'dayOfWeek': [
                'Monday',
                'Tuesday',
                'Wednesday',
                'Thursday',
                'Friday',
            ],
            'opens': '09:00',
        },
        'priceRange': '$$',
        'sameAs': socialSameAs(settings),
        'telephone': settings.contact.phones[0],
        'url': siteConfig.domain,
    }
}

function organizationSchema(settings: SiteSettings) {
    return {
        '@id': ORG_ID,
        '@type': 'Organization',
        'alternateName': siteConfig.name,
        'email': settings.contact.email,
        'foundingDate': String(siteConfig.foundedYear),
        'logo': { '@type': 'ImageObject', 'url': LOGO },
        'name': siteConfig.legalName,
        'sameAs': socialSameAs(settings),
        'telephone': settings.contact.phones[0],
        'url': siteConfig.domain,
    }
}

function websiteSchema(locale: Locale) {
    return {
        '@id': WEBSITE_ID,
        '@type': 'WebSite',
        'inLanguage': locale,
        'name': siteConfig.name,
        'publisher': { '@id': ORG_ID },
        'url': siteConfig.domain,
    }
}

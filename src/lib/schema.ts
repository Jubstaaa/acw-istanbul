import type { Locale } from '@/i18n/routing'
import { absoluteUrl } from '@/lib/seo'
import { siteConfig } from '@/lib/site-config'

const LOGO = `${siteConfig.domain}/media/images/logo.png`
const sameAs = Object.values(siteConfig.socials).filter(v =>
    v.startsWith('http')
)

const ORG_ID = `${siteConfig.domain}/#organization`
const WEBSITE_ID = `${siteConfig.domain}/#website`

export function organizationSchema() {
    return {
        '@id': ORG_ID,
        '@type': 'Organization',
        'alternateName': siteConfig.name,
        'email': siteConfig.contact.email,
        'foundingDate': String(siteConfig.foundedYear),
        'logo': { '@type': 'ImageObject', 'url': LOGO },
        'name': siteConfig.legalName,
        sameAs,
        'telephone': siteConfig.contact.phones[0],
        'url': siteConfig.domain,
    }
}

export function localBusinessSchema() {
    return {
        '@id': `${siteConfig.domain}/#localbusiness`,
        '@type': 'ProfessionalService',
        'address': {
            '@type': 'PostalAddress',
            'addressCountry': 'TR',
            'addressLocality': 'İstanbul',
            'addressRegion': 'İstanbul',
            'streetAddress': siteConfig.contact.address,
        },
        'email': siteConfig.contact.email,
        'geo': {
            '@type': 'GeoCoordinates',
            'latitude': siteConfig.contact.mapLat,
            'longitude': siteConfig.contact.mapLng,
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
        sameAs,
        'telephone': siteConfig.contact.phones[0],
        'url': siteConfig.domain,
    }
}

export function websiteSchema(locale: Locale) {
    return {
        '@id': WEBSITE_ID,
        '@type': 'WebSite',
        'inLanguage': locale,
        'name': siteConfig.name,
        'publisher': { '@id': ORG_ID },
        'url': siteConfig.domain,
    }
}

// Combined site-wide graph (Organization + LocalBusiness + WebSite).
export function siteGraph(locale: Locale) {
    return {
        '@context': 'https://schema.org',
        '@graph': [
            organizationSchema(),
            localBusinessSchema(),
            websiteSchema(locale),
        ],
    }
}

interface Crumb {
    name: string
    path: string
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

interface ArticleInput {
    cover?: string | null
    date: string
    description: string
    locale: Locale
    modified?: string
    slug: string
    title: string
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
        'name': locale === 'en' ? 'Blog' : 'Blog',
        'url': absoluteUrl(locale, '/blog'),
    }
}

interface TeamMember {
    name: string
    photo: string
    role: { en: string; tr: string }
}

export function teamSchema(locale: Locale, members: TeamMember[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        'itemListElement': members.map((m, i) => ({
            '@type': 'ListItem',
            'item': {
                '@type': 'Person',
                'image': `${siteConfig.domain}${m.photo}`,
                'jobTitle': m.role[locale],
                'name': m.name,
                'worksFor': { '@id': ORG_ID },
            },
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

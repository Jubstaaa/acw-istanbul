import type { Locale } from '@/i18n/routing'
import { siteConfig } from '@/lib/site-config'
import { absoluteUrl } from '@/lib/seo'

const LOGO = `${siteConfig.domain}/media/images/logo.png`
const sameAs = Object.values(siteConfig.socials).filter((v) => v.startsWith('http'))

const ORG_ID = `${siteConfig.domain}/#organization`
const WEBSITE_ID = `${siteConfig.domain}/#website`

export function organizationSchema() {
    return {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: siteConfig.legalName,
        alternateName: siteConfig.name,
        url: siteConfig.domain,
        logo: { '@type': 'ImageObject', url: LOGO },
        foundingDate: String(siteConfig.foundedYear),
        email: siteConfig.contact.email,
        telephone: siteConfig.contact.phones[0],
        sameAs,
    }
}

export function localBusinessSchema() {
    return {
        '@type': 'ProfessionalService',
        '@id': `${siteConfig.domain}/#localbusiness`,
        name: siteConfig.legalName,
        image: LOGO,
        url: siteConfig.domain,
        telephone: siteConfig.contact.phones[0],
        email: siteConfig.contact.email,
        priceRange: '$$',
        address: {
            '@type': 'PostalAddress',
            streetAddress: siteConfig.contact.address,
            addressLocality: 'İstanbul',
            addressRegion: 'İstanbul',
            addressCountry: 'TR',
        },
        geo: {
            '@type': 'GeoCoordinates',
            latitude: siteConfig.contact.mapLat,
            longitude: siteConfig.contact.mapLng,
        },
        openingHoursSpecification: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '09:00',
            closes: '18:00',
        },
        sameAs,
    }
}

export function websiteSchema(locale: Locale) {
    return {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: siteConfig.domain,
        name: siteConfig.name,
        inLanguage: locale,
        publisher: { '@id': ORG_ID },
    }
}

// Combined site-wide graph (Organization + LocalBusiness + WebSite).
export function siteGraph(locale: Locale) {
    return {
        '@context': 'https://schema.org',
        '@graph': [organizationSchema(), localBusinessSchema(), websiteSchema(locale)],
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
        itemListElement: crumbs.map((c, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: c.name,
            item: absoluteUrl(locale, c.path),
        })),
    }
}

interface ArticleInput {
    title: string
    description: string
    slug: string
    date: string
    modified?: string
    cover?: string | null
    locale: Locale
}

export function blogPostingSchema(post: ArticleInput) {
    const url = absoluteUrl(post.locale, `/blog/${post.slug}`)
    return {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.modified || post.date,
        inLanguage: post.locale,
        image: post.cover ? `${siteConfig.domain}${post.cover}` : LOGO,
        author: { '@type': 'Organization', name: siteConfig.legalName, url: siteConfig.domain },
        publisher: {
            '@type': 'Organization',
            name: siteConfig.legalName,
            logo: { '@type': 'ImageObject', url: LOGO },
        },
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    }
}

export function serviceSchema(locale: Locale, opts: { name: string; description: string; slug: string }) {
    return {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: opts.name,
        description: opts.description,
        url: absoluteUrl(locale, `/${opts.slug}`),
        serviceType: opts.name,
        areaServed: { '@type': 'Country', name: 'Türkiye' },
        provider: { '@id': ORG_ID },
    }
}

export function videoSchema(opts: {
    name: string
    description: string
    thumbnail: string
    contentUrl: string
    uploadDate: string
}) {
    return {
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        name: opts.name,
        description: opts.description,
        thumbnailUrl: `${siteConfig.domain}${opts.thumbnail}`,
        contentUrl: `${siteConfig.domain}${opts.contentUrl}`,
        uploadDate: opts.uploadDate,
        publisher: { '@id': ORG_ID },
    }
}

export function blogListSchema(locale: Locale, posts: { title: string; slug: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: locale === 'en' ? 'Blog' : 'Blog',
        url: absoluteUrl(locale, '/blog'),
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: {
            '@type': 'ItemList',
            itemListElement: posts.map((p, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                url: absoluteUrl(locale, `/blog/${p.slug}`),
                name: p.title,
            })),
        },
    }
}

interface TeamMember {
    name: string
    role: { tr: string; en: string }
    photo: string
}

export function teamSchema(locale: Locale, members: TeamMember[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        itemListElement: members.map((m, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: {
                '@type': 'Person',
                name: m.name,
                jobTitle: m.role[locale],
                image: `${siteConfig.domain}${m.photo}`,
                worksFor: { '@id': ORG_ID },
            },
        })),
    }
}

export function faqPageSchema(items: { q: string; a: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: items.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
    }
}

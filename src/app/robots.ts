import type { MetadataRoute } from 'next'

import { siteConfig } from '@/content/site-config'

export default function robots(): MetadataRoute.Robots {
    return {
        host: siteConfig.domain,
        rules: { allow: '/', disallow: ['/admin', '/api/'], userAgent: '*' },
        sitemap: `${siteConfig.domain}/sitemap.xml`,
    }
}

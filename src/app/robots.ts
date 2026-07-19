import type { MetadataRoute } from 'next'

import { siteConfig } from '@/lib/site-config'

export default function robots(): MetadataRoute.Robots {
    return {
        host: siteConfig.domain,
        rules: { allow: '/', disallow: '/api/', userAgent: '*' },
        sitemap: `${siteConfig.domain}/sitemap.xml`,
    }
}

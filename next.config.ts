import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'
import { withPayload } from '@payloadcms/next/withPayload'

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts')

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            { protocol: 'https', hostname: 'www.acwistanbul.com' },
            { protocol: 'https', hostname: 'acwistanbul.com' },
        ],
    },
    async redirects() {
        return [
            { source: '/index.php', destination: '/', permanent: true },
            // Blog is Turkish-only; funnel any EN blog URL to the single canonical TR page.
            { source: '/en/blog', destination: '/blog', permanent: true },
            { source: '/en/blog/:path*', destination: '/blog/:path*', permanent: true },
            {
                source: '/en/web-design-e-commerce',
                destination: '/en/web-tasarim-ve-e-ticaret-yazilim',
                permanent: true,
            },
            { source: '/en/branding-identity', destination: '/en/grafik-tasarim', permanent: true },
            {
                source: '/en/digital-platform',
                destination: '/en/sosyal-medya-yonetimi',
                permanent: true,
            },
            {
                source: '/en/advertising-photography',
                destination: '/en/reklam-fotografciligi',
                permanent: true,
            },
            {
                source: '/en/conventional-advertising',
                destination: '/en/tanitim-ve-reklam-filmi',
                permanent: true,
            },
            {
                source: '/en/pr-organization',
                destination: '/en/pr-ve-organizasyon',
                permanent: true,
            },
        ]
    },
}

export default withPayload(withNextIntl(nextConfig))

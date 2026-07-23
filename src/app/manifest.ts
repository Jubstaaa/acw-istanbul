import type { MetadataRoute } from 'next'

import { siteConfig } from '@/lib/site-config'

export default function manifest(): MetadataRoute.Manifest {
    return {
        background_color: '#fafaf7',
        description:
            'İstanbul merkezli 360° reklam ajansı — web yazılım, tasarım, sosyal medya ve film prodüksiyonu.',
        display: 'standalone',
        // '/icon' 404s — the file in app/ is served as '/icon.png'. Sizes must
        // match the real assets, and apple-icon is the only one big enough to
        // survive an install prompt.
        icons: [
            { sizes: '50x50', src: '/icon.png', type: 'image/png' },
            { sizes: '180x180', src: '/apple-icon', type: 'image/png' },
        ],
        name: siteConfig.legalName,
        short_name: siteConfig.name,
        start_url: '/',
        theme_color: '#ffe800',
    }
}

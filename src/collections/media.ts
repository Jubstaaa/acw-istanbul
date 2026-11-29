import type { CollectionConfig } from 'payload'

import { CMS_TAGS, revalidateMedia } from '@/lib/cms/revalidate'

export const Media: CollectionConfig = {
    access: { read: () => true },
    fields: [
        {
            label: 'Alternatif Metin',
            name: 'alt',
            type: 'text',
        },
    ],
    hooks: revalidateMedia([
        CMS_TAGS.posts,
        CMS_TAGS.references,
        CMS_TAGS.services,
        CMS_TAGS.siteSettings,
        CMS_TAGS.team,
    ]),
    labels: {
        plural: 'Medya',
        singular: 'Medya',
    },
    slug: 'media',
    upload: {
        formatOptions: { format: 'webp', options: { quality: 78 } },
        resizeOptions: {
            fit: 'inside',
            height: 2000,
            width: 2000,
            withoutEnlargement: true,
        },
    },
}

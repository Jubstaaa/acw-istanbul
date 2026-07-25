import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
    access: { read: () => true },
    fields: [
        {
            label: 'Alternatif Metin',
            name: 'alt',
            type: 'text',
        },
    ],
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

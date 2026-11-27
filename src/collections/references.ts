import type {
    CollectionAfterChangeHook,
    CollectionAfterDeleteHook,
    CollectionConfig,
} from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import type { Reference } from '@/payload-types'

import { REFERENCES_TAG } from '@/lib/cms-cache'

function revalidate() {
    if (process.env.DISABLE_REVALIDATE) return
    try {
        revalidateTag(REFERENCES_TAG, 'max')
        revalidatePath('/[locale]/referanslar', 'page')
        revalidatePath('/[locale]', 'page')
    } catch {}
}

const afterChange: CollectionAfterChangeHook<Reference> = ({ doc }) => {
    revalidate()
    return doc
}

const afterDelete: CollectionAfterDeleteHook<Reference> = ({ doc }) => {
    revalidate()
    return doc
}

export const References: CollectionConfig = {
    access: { read: () => true },
    admin: {
        defaultColumns: ['name', 'href', 'order'],
        useAsTitle: 'name',
    },
    fields: [
        {
            label: 'Marka Adı',
            name: 'name',
            required: true,
            type: 'text',
        },
        {
            label: 'Logo',
            name: 'logo',
            relationTo: 'media',
            type: 'upload',
        },
        {
            admin: { description: 'Markanın web sitesi (opsiyonel)' },
            label: 'Bağlantı (URL)',
            name: 'href',
            type: 'text',
        },
        {
            admin: {
                description: 'Küçükten büyüğe sıralanır',
                position: 'sidebar',
            },
            defaultValue: 0,
            label: 'Sıra',
            name: 'order',
            type: 'number',
        },
    ],
    hooks: { afterChange: [afterChange], afterDelete: [afterDelete] },
    labels: {
        plural: 'Referanslar',
        singular: 'Referans',
    },
    slug: 'references',
}

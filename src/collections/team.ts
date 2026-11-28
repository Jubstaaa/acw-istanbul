import type {
    CollectionAfterChangeHook,
    CollectionAfterDeleteHook,
    CollectionConfig,
} from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import type { Team as TeamDoc } from '@/payload-types'

import { TEAM_TAG } from '@/lib/cms-cache'

function revalidate() {
    if (process.env.DISABLE_REVALIDATE) return
    try {
        revalidateTag(TEAM_TAG, 'max')
        revalidatePath('/[locale]/ekip', 'page')
        revalidatePath('/[locale]', 'page')
    } catch {}
}

const afterChange: CollectionAfterChangeHook<TeamDoc> = ({ doc }) => {
    revalidate()
    return doc
}

const afterDelete: CollectionAfterDeleteHook<TeamDoc> = ({ doc }) => {
    revalidate()
    return doc
}

export const Team: CollectionConfig = {
    access: { read: () => true },
    admin: {
        defaultColumns: ['name', 'role', 'order'],
        useAsTitle: 'name',
    },
    fields: [
        {
            label: 'İsim',
            name: 'name',
            required: true,
            type: 'text',
        },
        {
            admin: { description: 'Kod adı (ör. Mr. Boss)' },
            label: 'Kod Adı',
            name: 'code',
            type: 'text',
        },
        {
            label: 'Ünvan',
            localized: true,
            name: 'role',
            type: 'text',
        },
        {
            label: 'Biyografi',
            localized: true,
            name: 'bio',
            type: 'textarea',
        },
        {
            label: 'Fotoğraf',
            name: 'photo',
            relationTo: 'media',
            type: 'upload',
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
        plural: 'Ekip',
        singular: 'Ekip Üyesi',
    },
    slug: 'team',
}

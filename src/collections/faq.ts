import type {
    CollectionAfterChangeHook,
    CollectionAfterDeleteHook,
    CollectionConfig,
} from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import type { Faq as FaqDoc } from '@/payload-types'

import { FAQ_TAG } from '@/lib/cms-cache'

function revalidate() {
    if (process.env.DISABLE_REVALIDATE) return
    try {
        revalidateTag(FAQ_TAG, 'max')
        revalidatePath('/[locale]/sikca-sorulan-sorular', 'page')
        revalidatePath('/[locale]', 'page')
    } catch {}
}

const afterChange: CollectionAfterChangeHook<FaqDoc> = ({ doc }) => {
    revalidate()
    return doc
}

const afterDelete: CollectionAfterDeleteHook<FaqDoc> = ({ doc }) => {
    revalidate()
    return doc
}

export const Faq: CollectionConfig = {
    access: { read: () => true },
    admin: {
        defaultColumns: ['question', 'order'],
        useAsTitle: 'question',
    },
    fields: [
        {
            label: 'Soru',
            localized: true,
            name: 'question',
            required: true,
            type: 'text',
        },
        {
            label: 'Cevap',
            localized: true,
            name: 'answer',
            required: true,
            type: 'textarea',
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
        plural: 'Sıkça Sorulan Sorular',
        singular: 'Soru',
    },
    slug: 'faq',
}

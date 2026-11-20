import { revalidateTag } from 'next/cache'

import type {
    CollectionAfterChangeHook,
    CollectionAfterDeleteHook,
    GlobalAfterChangeHook,
    PayloadRequest,
} from 'payload'

// One tag per CMS source. The readers in lib/cms.ts and lib/blog/blog.ts attach
// them to their cached results, and the collection and global hooks expire
// them; Next then re-renders every cached page whose render read that tag.
export const CMS_TAGS = {
    categories: 'categories',
    faq: 'faq',
    landings: 'landings',
    posts: 'posts',
    references: 'references',
    services: 'services',
    siteSettings: 'site-settings',
    team: 'team',
} as const

export type CmsTag = (typeof CMS_TAGS)[keyof typeof CMS_TAGS]

// Expired rather than marked stale: an editor who saves expects the next view
// of the page to show the change.
const EXPIRE_NOW = { expire: 0 }

function expire(tags: readonly CmsTag[], req: PayloadRequest) {
    // Bulk imports and seed scripts run outside Next, where there is no cache
    // to reach; they set DISABLE_REVALIDATE instead of logging every write.
    if (process.env.DISABLE_REVALIDATE) return
    for (const tag of tags) {
        try {
            revalidateTag(tag, EXPIRE_NOW)
        } catch (err) {
            req.payload.logger.error(
                { err, tag },
                'CMS cache revalidation failed: pages that read this tag keep showing the old content'
            )
        }
    }
}

export function revalidateCollection(tags: readonly CmsTag[]): {
    afterChange: CollectionAfterChangeHook[]
    afterDelete: CollectionAfterDeleteHook[]
} {
    return {
        afterChange: [
            ({ doc, req }) => {
                expire(tags, req)
                return doc
            },
        ],
        afterDelete: [
            ({ doc, req }) => {
                expire(tags, req)
                return doc
            },
        ],
    }
}

export function revalidateGlobal(tags: readonly CmsTag[]): {
    afterChange: GlobalAfterChangeHook[]
} {
    return {
        afterChange: [
            ({ doc, req }) => {
                expire(tags, req)
                return doc
            },
        ],
    }
}

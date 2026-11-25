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

// One post's own page. Saving a post expires only this tag at once; the lists
// that also show it carry `posts`, which is marked stale instead, so a save
// does not turn every blog page into a blocking render.
export const postTag = (slug: string) => `post:${slug}`

// Expired rather than marked stale: an editor who saves expects the next view
// of the page to show the change.
const EXPIRE_NOW = { expire: 0 }

// The next view still gets the old content while Next re-renders it.
const STALE = 'max'

type Profile = typeof EXPIRE_NOW | typeof STALE

function expire(
    tags: readonly string[],
    req: PayloadRequest,
    profile: Profile = EXPIRE_NOW
) {
    // Bulk imports and seed scripts run outside Next, where there is no cache
    // to reach; they set DISABLE_REVALIDATE instead of logging every write.
    if (process.env.DISABLE_REVALIDATE) return
    for (const tag of tags) {
        try {
            revalidateTag(tag, profile)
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

// A new upload is referenced by nothing yet, and a replaced file rarely needs
// to show up on the very next view; its readers cover most of the site, so
// they are marked stale rather than expired.
export function revalidateMedia(tags: readonly CmsTag[]): {
    afterChange: CollectionAfterChangeHook[]
    afterDelete: CollectionAfterDeleteHook[]
} {
    return {
        afterChange: [
            ({ doc, operation, req }) => {
                if (operation !== 'create') expire(tags, req, STALE)
                return doc
            },
        ],
        afterDelete: [
            ({ doc, req }) => {
                expire(tags, req, STALE)
                return doc
            },
        ],
    }
}

interface PostState {
    _status?: 'draft' | 'published' | null
    slug?: string | null
}

function expirePost(
    doc: PostState,
    previousDoc: PostState | undefined,
    req: PayloadRequest
) {
    const slugs = new Set([doc.slug, previousDoc?.slug].filter(Boolean))
    expire(
        [...slugs].map(slug => postTag(slug as string)),
        req
    )
    expire([CMS_TAGS.posts], req, STALE)
}

export function revalidatePosts(): {
    afterChange: CollectionAfterChangeHook[]
    afterDelete: CollectionAfterDeleteHook[]
} {
    return {
        afterChange: [
            ({ doc, previousDoc, req }) => {
                const neverPublished =
                    doc._status === 'draft' &&
                    previousDoc?._status !== 'published'
                if (!neverPublished) expirePost(doc, previousDoc, req)
                return doc
            },
        ],
        afterDelete: [
            ({ doc, req }) => {
                expirePost(doc, undefined, req)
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

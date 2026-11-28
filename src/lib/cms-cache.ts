import type {
    CollectionAfterChangeHook,
    CollectionAfterDeleteHook,
    GlobalAfterChangeHook,
    PayloadRequest,
    TypeWithID,
} from 'payload'

import { revalidateTag } from 'next/cache'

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

export const postTag = (slug: string) => `post:${slug}`

const EXPIRE_NOW = { expire: 0 }

const STALE = 'max'

type PostDoc = PostState & TypeWithID

interface PostState {
    _status?: 'draft' | 'published' | null
    slug?: null | string
}

type Profile = typeof EXPIRE_NOW | typeof STALE

export function revalidateCollection<T extends TypeWithID = TypeWithID>(
    tags: readonly CmsTag[]
): {
    afterChange: CollectionAfterChangeHook<T>[]
    afterDelete: CollectionAfterDeleteHook<T>[]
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
                return doc as Record<string, unknown>
            },
        ],
    }
}

export function revalidateMedia<T extends TypeWithID = TypeWithID>(
    tags: readonly CmsTag[]
): {
    afterChange: CollectionAfterChangeHook<T>[]
    afterDelete: CollectionAfterDeleteHook<T>[]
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

export function revalidatePosts(): {
    afterChange: CollectionAfterChangeHook<PostDoc>[]
    afterDelete: CollectionAfterDeleteHook<PostDoc>[]
} {
    return {
        afterChange: [
            ({ doc, previousDoc, req }) => {
                if (!isUnpublishedDraft(doc, previousDoc)) {
                    expirePost(doc, previousDoc, req)
                }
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

function expire(
    tags: readonly string[],
    req: PayloadRequest,
    profile: Profile = EXPIRE_NOW
) {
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

function expirePost(
    doc: PostState,
    previousDoc: PostState | undefined,
    req: PayloadRequest
) {
    const slugs = new Set<string>()
    for (const slug of [doc.slug, previousDoc?.slug]) {
        if (slug) slugs.add(slug)
    }
    expire([...slugs].map(postTag), req)
    expire([CMS_TAGS.posts], req, STALE)
}

function isUnpublishedDraft(
    doc: PostState,
    previousDoc: PostState | undefined
): boolean {
    return doc._status === 'draft' && previousDoc?._status !== 'published'
}

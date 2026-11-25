import { describe, expect, test } from 'bun:test'
import type { CollectionConfig, GlobalConfig } from 'payload'

import { SiteSettings } from '../globals/site-settings'

import { Categories } from './categories'
import { Faq } from './faq'
import { Landings } from './landings'
import { Media } from './media'
import { Posts } from './posts'
import { References } from './references'
import { Services } from './services'
import { Team } from './team'
import { Users } from './users'

type Read = (args: { req: { user: unknown } }) => unknown

const canRead = (config: CollectionConfig | GlobalConfig, user: unknown) =>
    (config.access?.read as Read)({ req: { user } })

describe('read access', () => {
    test.each(
        [Faq, Landings, Media, References, Services, Team, SiteSettings].map(
            c => [c.slug, c] as const
        )
    )('%s is public', (_slug, config) => {
        expect(canRead(config, null)).toBe(true)
    })

    // Posts keep drafts and versions: the public pages read them through the
    // local API with a published filter, never through the REST API.
    test.each([Posts, Categories].map(c => [c.slug, c] as const))(
        '%s is readable only when signed in',
        (_slug, config) => {
            expect(canRead(config, null)).toBe(false)
            expect(canRead(config, { id: 1 })).toBe(true)
        }
    )
})

describe('password reset email', () => {
    const reset =
        typeof Users.auth === 'object' ? Users.auth.forgotPassword : undefined

    test('links to the admin reset page with the token', async () => {
        const html = await (
            reset?.generateEmailHTML as (a: {
                token: string
            }) => Promise<string>
        )({ token: 'tok123' })
        expect(html).toContain('/admin/reset/tok123')
        expect(html).toContain('Parolayı Sıfırla')
    })

    test('has a Turkish subject', () => {
        expect((reset?.generateEmailSubject as () => string)()).toBe(
            'ACW İstanbul — Parola Sıfırlama'
        )
    })
})

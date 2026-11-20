import path from 'path'
import { fileURLToPath } from 'url'

import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import { tr } from '@payloadcms/translations/languages/tr'
import { buildConfig } from 'payload'
import sharp from 'sharp'

import { Categories } from './collections/categories'
import { Faq } from './collections/faq'
import { Landings } from './collections/landings'
import { Media } from './collections/media'
import { Posts } from './collections/posts'
import { References } from './collections/references'
import { Services } from './collections/services'
import { Team } from './collections/team'
import { Users } from './collections/users'
import { SiteSettings } from './globals/site-settings'
import { emailRelayAdapter } from './lib/email-relay'
import { migrations } from './migrations'

const dirname = path.dirname(fileURLToPath(import.meta.url))

const serverURL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

// Uploads live in a DigitalOcean Spaces bucket and are served straight from its
// CDN edge, so the droplet never streams image bytes. Bucket and region are
// fixed deployment constants — the CDN hostname derived from them is also
// hardcoded in next.config.ts (remotePatterns and the CSP), so change them
// together.
const S3_REGION = 'fra1'
const S3_BUCKET = 'acw'
const S3_MEDIA_PREFIX = 'media'
const CDN_BASE = `https://${S3_BUCKET}.${S3_REGION}.cdn.digitaloceanspaces.com`

// Keyed off NODE_ENV rather than the credentials, so the URL shape cannot depend
// on whether a process happens to hold them: gating on the credentials would
// give `/api/media/file/...` URLs instead of CDN ones wherever they are absent.
// The S3 client is created lazily, so being "enabled" without credentials is
// harmless. Local dev keeps writing uploads to disk.
const s3Enabled = process.env.NODE_ENV === 'production'

export default buildConfig({
    admin: {
        components: {
            graphics: {
                Icon: '/components/admin/admin-graphics#AdminIcon',
                Logo: '/components/admin/admin-graphics#AdminLogo',
            },
        },
        importMap: { baseDir: path.resolve(dirname) },
        meta: {
            description: 'ACW İstanbul blog yönetim paneli.',
            icons: { icon: '/icon.png' },
            title: 'ACW İstanbul',
            titleSuffix: ' — Blog Yönetim Paneli',
        },
        theme: 'dark',
        user: Users.slug,
    },
    collections: [
        Posts,
        Categories,
        Team,
        References,
        Services,
        Landings,
        Faq,
        Media,
        Users,
    ],
    cors: [serverURL],
    csrf: [serverURL],
    db: sqliteAdapter({
        client: {
            url: process.env.DATABASE_URI || 'file:./payload-data/acw.db',
        },
        // Production never pushes schema, so pending migrations run when Payload
        // initialises there: at server start (src/instrumentation.ts), before
        // any request. The deploy snapshots the database first and restores it
        // if the release never turns healthy (deploy.yml).
        prodMigrations: migrations,
    }),
    editor: lexicalEditor(),
    email: process.env.EMAIL_RELAY_URL
        ? emailRelayAdapter({
              defaultFromAddress:
                  process.env.SMTP_FROM || 'noreply@acwistanbul.com',
              defaultFromName: 'ACW İstanbul',
              token: process.env.EMAIL_RELAY_TOKEN || '',
              url: process.env.EMAIL_RELAY_URL,
          })
        : nodemailerAdapter({
              defaultFromAddress:
                  process.env.SMTP_FROM || 'noreply@acwistanbul.com',
              defaultFromName: 'ACW İstanbul',
              transportOptions: {
                  auth: {
                      pass: process.env.SMTP_PASS,
                      user: process.env.SMTP_USER,
                  },
                  host: process.env.SMTP_HOST,
                  port: Number(process.env.SMTP_PORT || 587),
                  secure: process.env.SMTP_PORT === '465',
              },
          }),
    globals: [SiteSettings],
    // Nothing consumes it: the admin panel talks to the REST API and the site
    // reads through the Local API, so this only ever exposed a second query
    // surface — and one that can nest arbitrarily deep — to the internet.
    graphQL: { disable: true },
    i18n: {
        fallbackLanguage: 'tr',
        supportedLanguages: { tr },
    },
    localization: {
        defaultLocale: 'tr',
        fallback: true,
        locales: [
            { code: 'tr', label: 'Türkçe' },
            { code: 'en', label: 'English' },
        ],
    },
    plugins: [
        s3Storage({
            acl: 'public-read',
            // Production runs with NODE_ENV=production, where the SQLite adapter
            // never pushes schema — so the injected `prefix` column has to exist
            // in every environment, plugin enabled or not.
            alwaysInsertFields: true,
            bucket: S3_BUCKET,
            collections: {
                media: {
                    disablePayloadAccessControl: true,
                    generateFileURL: ({ filename, prefix }) =>
                        `${CDN_BASE}/${prefix || S3_MEDIA_PREFIX}/${filename}`,
                    prefix: S3_MEDIA_PREFIX,
                },
            },
            config: {
                credentials: {
                    accessKeyId: process.env.S3_ACCESS_KEY_ID as string,
                    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY as string,
                },
                endpoint: `https://${S3_REGION}.digitaloceanspaces.com`,
                forcePathStyle: false,
                region: S3_REGION,
            },
            enabled: s3Enabled,
        }),
    ],
    secret: process.env.PAYLOAD_SECRET || '',
    serverURL,
    sharp,
    typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
})

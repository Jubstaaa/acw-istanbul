import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import { tr } from '@payloadcms/translations/languages/tr'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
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
import { CDN_BASE } from './lib/cdn'
import { emailRelayAdapter } from './lib/email-relay'
import { reportPayloadError } from './lib/glitchtip'
import { migrations } from './migrations'

const dirname = path.dirname(fileURLToPath(import.meta.url))

const serverURL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

const S3_REGION = 'fra1'
const S3_BUCKET = 'acw'
const S3_MEDIA_PREFIX = 'media'

const s3Enabled = process.env.NODE_ENV === 'production'

export default buildConfig({
    admin: {
        components: {
            graphics: {
                Icon: '@/components/admin/admin-graphics#AdminIcon',
                Logo: '@/components/admin/admin-graphics#AdminLogo',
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

    graphQL: { disable: true },
    hooks: {
        afterError: [reportPayloadError],
    },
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
                    accessKeyId: process.env.S3_ACCESS_KEY_ID ?? '',
                    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY ?? '',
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

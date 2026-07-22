import path from 'path'
import { fileURLToPath } from 'url'

import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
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

const dirname = path.dirname(fileURLToPath(import.meta.url))

const serverURL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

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
    }),
    editor: lexicalEditor(),
    email: nodemailerAdapter({
        defaultFromAddress: process.env.SMTP_FROM || 'noreply@acwistanbul.com',
        defaultFromName: 'ACW İstanbul',
        transportOptions: {
            auth: {
                pass: process.env.SMTP_PASS,
                user: process.env.SMTP_USER,
            },
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT || 587),
            secure: process.env.SMTP_PORT === '465',
            tls: { rejectUnauthorized: false },
        },
    }),
    globals: [SiteSettings],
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
    secret: process.env.PAYLOAD_SECRET || '',
    serverURL,
    sharp,
    typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
})

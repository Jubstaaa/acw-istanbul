import path from 'path'
import { fileURLToPath } from 'url'
import { buildConfig } from 'payload'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { resendAdapter } from '@payloadcms/email-resend'
import { tr } from '@payloadcms/translations/languages/tr'
import { en } from '@payloadcms/translations/languages/en'
import sharp from 'sharp'
import { Users } from './collections/users'
import { Media } from './collections/media'
import { Categories } from './collections/categories'
import { Posts } from './collections/posts'

const dirname = path.dirname(fileURLToPath(import.meta.url))

const serverURL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export default buildConfig({
    serverURL,
    cors: [serverURL],
    csrf: [serverURL],
    admin: { user: Users.slug, theme: 'all' },
    i18n: {
        supportedLanguages: { tr, en },
        fallbackLanguage: 'tr',
    },
    editor: lexicalEditor(),
    // Admin auth emails (password reset, verification) via Resend.
    // TODO: on the Plesk server, switch to nodemailer/SMTP if preferred.
    email: resendAdapter({
        apiKey: process.env.RESEND_API_KEY || '',
        defaultFromAddress: 'noreply@ilkerbalcilar.com',
        defaultFromName: 'ACW İstanbul',
    }),
    collections: [Posts, Categories, Media, Users],
    secret: process.env.PAYLOAD_SECRET || '',
    db: sqliteAdapter({
        client: { url: process.env.DATABASE_URI || 'file:./payload-data/acw.db' },
    }),
    sharp,
    typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
})

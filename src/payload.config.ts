import path from 'path'
import { fileURLToPath } from 'url'

import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { en } from '@payloadcms/translations/languages/en'
import { tr } from '@payloadcms/translations/languages/tr'
import { buildConfig } from 'payload'
import sharp from 'sharp'

import { Categories } from './collections/categories'
import { Media } from './collections/media'
import { Posts } from './collections/posts'
import { Users } from './collections/users'

const dirname = path.dirname(fileURLToPath(import.meta.url))

const serverURL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export default buildConfig({
    admin: { theme: 'all', user: Users.slug },
    collections: [Posts, Categories, Media, Users],
    cors: [serverURL],
    csrf: [serverURL],
    db: sqliteAdapter({
        client: {
            url: process.env.DATABASE_URI || 'file:./payload-data/acw.db',
        },
    }),
    editor: lexicalEditor(),
    // Form + admin auth emails via the Plesk server's own SMTP (self-hosted,
    // no external provider). Set SMTP_* env on the server.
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
            // Self-hosted Plesk mail has no valid public cert; accept it so
            // STARTTLS doesn't fail on hostname/self-signed mismatch.
            tls: { rejectUnauthorized: false },
        },
    }),
    i18n: {
        fallbackLanguage: 'tr',
        supportedLanguages: { en, tr },
    },
    secret: process.env.PAYLOAD_SECRET || '',
    serverURL,
    sharp,
    typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
})

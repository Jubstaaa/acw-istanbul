import path from 'path'
import { fileURLToPath } from 'url'
import { buildConfig } from 'payload'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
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
    // Form + admin auth emails via the Plesk server's own SMTP (self-hosted,
    // no external provider). Set SMTP_* env on the server.
    email: nodemailerAdapter({
        defaultFromAddress: process.env.SMTP_FROM || 'noreply@acwistanbul.com',
        defaultFromName: 'ACW İstanbul',
        transportOptions: {
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT || 587),
            secure: process.env.SMTP_PORT === '465',
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
            // Self-hosted Plesk mail has no valid public cert; accept it so
            // STARTTLS doesn't fail on hostname/self-signed mismatch.
            tls: { rejectUnauthorized: false },
        },
    }),
    collections: [Posts, Categories, Media, Users],
    secret: process.env.PAYLOAD_SECRET || '',
    db: sqliteAdapter({
        client: { url: process.env.DATABASE_URI || 'file:./payload-data/acw.db' },
    }),
    sharp,
    typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
})

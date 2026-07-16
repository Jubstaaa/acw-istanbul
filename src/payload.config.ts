import path from 'path'
import { fileURLToPath } from 'url'
import { buildConfig } from 'payload'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { tr } from '@payloadcms/translations/languages/tr'
import { en } from '@payloadcms/translations/languages/en'
import sharp from 'sharp'
import { Users } from './collections/users'
import { Media } from './collections/media'
import { Categories } from './collections/categories'
import { Posts } from './collections/posts'

const dirname = path.dirname(fileURLToPath(import.meta.url))

export default buildConfig({
    admin: { user: Users.slug, theme: 'all' },
    i18n: {
        supportedLanguages: { tr, en },
        fallbackLanguage: 'tr',
    },
    editor: lexicalEditor(),
    collections: [Posts, Categories, Media, Users],
    secret: process.env.PAYLOAD_SECRET || '',
    db: sqliteAdapter({
        client: { url: process.env.DATABASE_URI || 'file:./payload-data/acw.db' },
    }),
    sharp,
    typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
})

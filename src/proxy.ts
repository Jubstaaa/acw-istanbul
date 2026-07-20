import type { NextRequest } from 'next/server'

import createMiddleware from 'next-intl/middleware'

import { routing } from './i18n/routing'

const handle = createMiddleware(routing)

export default async function proxy(request: NextRequest) {
    const response = await handle(request)
    const link = response.headers.get('link')
    if (link?.includes('http://')) {
        response.headers.set('link', link.replaceAll('http://', 'https://'))
    }
    return response
}

export const config = {
    matcher: [
        '/((?!api|admin|_next|_vercel|opengraph-image|icon|apple-icon|.*\\..*).*)',
    ],
}

import type { NextRequest } from 'next/server'

import createMiddleware from 'next-intl/middleware'

import { routing } from './i18n/routing'

const handle = createMiddleware(routing)

// next-intl builds the alternate-language `Link` header from the request's
// origin. Behind iisnode the TLS is terminated upstream and the request reaches
// Node as http://, and this Plesk host's web.config cannot inject
// X-Forwarded-Proto (locked sections). The public origin is https-only
// (http redirects to https), so force the header back to https here.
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

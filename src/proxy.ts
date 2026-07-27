import { type NextRequest, NextResponse } from 'next/server'

import createMiddleware from 'next-intl/middleware'

import { routing } from './i18n/routing'
import { decodes, repairEscapes } from './lib/repair-escapes'

const handle = createMiddleware(routing)

export default async function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl

    // Before next-intl: a malformed escape would otherwise reach the route
    // param decoder and surface as a 500. See lib/repair-escapes.
    if (pathname.includes('%') && !decodes(pathname)) {
        const repaired = repairEscapes(pathname)

        if (repaired !== pathname && decodes(repaired)) {
            const url = request.nextUrl.clone()
            url.pathname = repaired
            return NextResponse.redirect(url, 301)
        }

        // Nothing salvageable — still answer 404 rather than 500, so crawlers
        // stop treating these as server faults.
        return new NextResponse('Not Found', { status: 404 })
    }

    const response = await handle(request)
    const link = response.headers.get('link')
    if (link?.includes('http://')) {
        response.headers.set('link', link.replaceAll('http://', 'https://'))
    }
    return response
}

export const config = {
    matcher: [
        '/((?!api|admin|_next|opengraph-image|icon|apple-icon|.*\\..*).*)',
    ],
}

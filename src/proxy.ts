import createMiddleware from 'next-intl/middleware'
import { type NextRequest, NextResponse } from 'next/server'

import { routing } from './i18n/routing'
import { decodes, repairEscapes } from './lib/repair-escapes'

const handle = createMiddleware(routing)

export default function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl

    if (pathname.includes('%') && !decodes(pathname)) {
        const repaired = repairEscapes(pathname)

        if (repaired !== pathname && decodes(repaired)) {
            const url = request.nextUrl.clone()
            url.pathname = repaired
            return NextResponse.redirect(url, 301)
        }

        return new NextResponse('Not Found', { status: 404 })
    }

    const response = handle(request)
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

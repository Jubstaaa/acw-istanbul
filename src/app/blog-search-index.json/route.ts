import { NextResponse } from 'next/server'
import { getSearchIndex } from '@/lib/blog'

// Blog search runs entirely in the browser against this index — zero per-search
// server cost. getSearchIndex() reads from the POSTS_TAG data cache (no DB hit
// per request) and regenerates only when a post changes in Payload. The response
// is also edge-cacheable (Cloudflare) via Cache-Control.
export async function GET() {
    const index = await getSearchIndex()
    return NextResponse.json(index, {
        headers: {
            'Cache-Control': 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400',
        },
    })
}

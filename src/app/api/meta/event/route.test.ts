import { beforeEach, describe, expect, mock, test } from 'bun:test'
import { NextRequest } from 'next/server'

const sendMetaEvent = mock(async (event: unknown) => Boolean(event))
void mock.module('@/lib/meta-conversions-api', () => ({ sendMetaEvent }))

process.env.NEXT_PUBLIC_SITE_URL = 'https://www.acwistanbul.com'

const { POST } = await import('./route')

const SITE = 'https://www.acwistanbul.com'

function consentCookie(categories: string[]) {
    const value = encodeURIComponent(JSON.stringify({ categories }))
    return `acw_consent=${value}`
}
let ipCounter = 0

function nextIp() {
    ipCounter += 1
    return `198.51.100.${ipCounter}`
}

function post(
    body: unknown,
    {
        headers = {},
        ip = nextIp(),
    }: { headers?: Record<string, string>; ip?: string } = {}
) {
    return new NextRequest(`${SITE}/api/meta/event`, {
        body: typeof body === 'string' ? body : JSON.stringify(body),
        headers: {
            'cf-connecting-ip': ip,
            'content-type': 'application/json',
            'cookie': consentCookie(['necessary', 'analytics', 'marketing']),
            'origin': SITE,
            'user-agent': 'test-agent',
            ...headers,
        },
        method: 'POST',
    })
}

let eventCounter = 0
const validEvent = () => {
    eventCounter += 1
    return {
        eventId: `lead_1700000000000_${eventCounter}abcdef`,
        eventName: 'Lead',
        eventSourceUrl: `${SITE}/iletisim`,
    }
}

beforeEach(() => {
    sendMetaEvent.mockClear()
})

describe('POST /api/meta/event', () => {
    test('forwards a valid same-origin event with the Caddy-supplied IP', async () => {
        const event = validEvent()
        const res = await POST(
            post(event, {
                headers: { 'x-forwarded-for': '1.1.1.1' },
                ip: '203.0.113.50',
            })
        )

        expect(res.status).toBe(200)
        expect(sendMetaEvent).toHaveBeenCalledTimes(1)
        const sent = sendMetaEvent.mock.calls[0]?.[0] as {
            eventName: string
            eventSourceUrl: string
            userData: Record<string, string>
        }
        expect(sent.eventName).toBe('Lead')
        expect(sent.eventSourceUrl).toBe(`${SITE}/iletisim`)
        expect(sent.userData.client_ip_address).toBe('203.0.113.50')
    })

    test('rejects a cross-origin or Origin-less caller', async () => {
        const cross = await POST(
            post(validEvent(), { headers: { origin: 'https://evil.example' } })
        )
        expect(cross.status).toBe(403)

        const req = post(validEvent())
        req.headers.delete('origin')
        expect((await POST(req)).status).toBe(403)

        expect(sendMetaEvent).not.toHaveBeenCalled()
    })

    test('forwards nothing without marketing consent', async () => {
        const noChoice = post(validEvent(), { headers: { cookie: '' } })
        const rejected = post(validEvent(), {
            headers: { cookie: consentCookie(['necessary']) },
        })
        const analyticsOnly = post(validEvent(), {
            headers: { cookie: consentCookie(['necessary', 'analytics']) },
        })

        for (const req of [noChoice, rejected, analyticsOnly]) {
            const res = await POST(req)
            expect(res.status).toBe(403)
            expect(await res.json()).toEqual({
                error: 'consent_required',
                ok: false,
            })
        }
        expect(sendMetaEvent).not.toHaveBeenCalled()
    })

    test('accepts the PageView the inline pixel bootstrap sends', async () => {
        const res = await POST(post({ ...validEvent(), eventName: 'PageView' }))
        expect(res.status).toBe(200)
    })

    test('rejects event names outside the allow-list', async () => {
        for (const eventName of ['Purchase', 'pageview', '']) {
            const res = await POST(post({ ...validEvent(), eventName }))
            expect(res.status).toBe(400)
        }
        expect(sendMetaEvent).not.toHaveBeenCalled()
    })

    test('rejects malformed JSON and malformed event ids', async () => {
        expect((await POST(post('{not json'))).status).toBe(400)
        expect(
            (await POST(post({ ...validEvent(), eventId: 'x' }))).status
        ).toBe(400)
        expect(
            (
                await POST(
                    post({ ...validEvent(), eventId: 'bad id with spaces' })
                )
            ).status
        ).toBe(400)
        expect(sendMetaEvent).not.toHaveBeenCalled()
    })

    test('rejects an oversized body before parsing it', async () => {
        const res = await POST(
            post({ ...validEvent(), padding: 'x'.repeat(10_000) })
        )
        expect(res.status).toBe(413)
    })

    test('replaces an off-site eventSourceUrl with the site root', async () => {
        await POST(
            post({ ...validEvent(), eventSourceUrl: 'https://evil.example/x' })
        )
        const sent = sendMetaEvent.mock.calls[0]?.[0] as {
            eventSourceUrl: string
        }
        expect(sent.eventSourceUrl).toBe(`${SITE}/`)
    })

    test('sends a repeated eventId only once', async () => {
        const event = validEvent()

        expect((await POST(post(event))).status).toBe(200)
        expect((await POST(post(event))).status).toBe(200)
        expect(sendMetaEvent).toHaveBeenCalledTimes(1)
    })

    test('lets a failed send be retried with the same eventId', async () => {
        const event = validEvent()
        sendMetaEvent.mockImplementationOnce(async () => false)

        expect((await POST(post(event))).status).toBe(502)
        expect((await POST(post(event))).status).toBe(200)
        expect(sendMetaEvent).toHaveBeenCalledTimes(2)
    })

    test('rate-limits a single IP', async () => {
        const ip = '203.0.113.99'
        const statuses: number[] = []
        for (let i = 0; i < 25; i++) {
            statuses.push((await POST(post(validEvent(), { ip }))).status)
        }

        expect(statuses.filter(s => s === 200)).toHaveLength(20)
        expect(statuses.at(-1)).toBe(429)
    })
})

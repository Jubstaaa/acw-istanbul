import { afterEach, beforeEach, describe, expect, spyOn, test } from 'bun:test'

import { sendMetaEvent } from './meta-conversions-api'

let fetchSpy: ReturnType<typeof spyOn<typeof globalThis, 'fetch'>> | undefined
let logged: ReturnType<typeof spyOn<Console, 'error'>>

const stubGraph = (answer: () => Promise<Response>) => {
    fetchSpy = spyOn(globalThis, 'fetch').mockImplementation(
        answer as unknown as typeof fetch
    )
    return fetchSpy
}

const event = {
    eventId: 'evt-1',
    eventName: 'Lead',
    eventSourceUrl: 'https://www.acwistanbul.com/iletisim',
}

beforeEach(() => {
    process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID = '123'
    process.env.META_ACCESS_TOKEN = 'secret token'
    logged = spyOn(console, 'error').mockImplementation(() => {})
})

afterEach(() => {
    delete process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID
    delete process.env.META_ACCESS_TOKEN
    fetchSpy?.mockRestore()
    fetchSpy = undefined
    logged.mockRestore()
})

describe('sendMetaEvent', () => {
    test('reports false without calling Meta when credentials are missing', async () => {
        delete process.env.META_ACCESS_TOKEN
        const graph = stubGraph(async () => Response.json({}))
        expect(await sendMetaEvent(event)).toBe(false)
        expect(graph).not.toHaveBeenCalled()
        expect(logged).toHaveBeenCalled()
    })

    test('posts one website event to the pixel and reports success', async () => {
        const graph = stubGraph(async () =>
            Response.json({ events_received: 1 })
        )
        const sent = await sendMetaEvent({
            ...event,
            customData: { value: 1 },
            testEventCode: 'TEST1',
            userData: { em: ['hash'] },
        })
        expect(sent).toBe(true)
        const [url, init] = graph.mock.calls[0] ?? []
        expect(url as string).toStartWith(
            'https://graph.facebook.com/v25.0/123/events?access_token=secret%20token'
        )
        expect(JSON.parse(init?.body as string)).toEqual({
            data: [
                {
                    action_source: 'website',
                    custom_data: { value: 1 },
                    event_id: 'evt-1',
                    event_name: 'Lead',
                    event_source_url: event.eventSourceUrl,
                    event_time: expect.any(Number),
                    user_data: { em: ['hash'] },
                },
            ],
            test_event_code: 'TEST1',
        })
    })

    test('reports false and logs Meta’s error on a non-2xx answer', async () => {
        stubGraph(async () =>
            Response.json({ error: { message: 'bad' } }, { status: 400 })
        )
        expect(await sendMetaEvent(event)).toBe(false)
        expect(logged.mock.calls[0]?.[1]).toBe(400)
    })

    test('reports false when Meta answers with a non-JSON body', async () => {
        stubGraph(
            async () => new Response('<html>down</html>', { status: 503 })
        )
        expect(await sendMetaEvent(event)).toBe(false)
        expect(logged.mock.calls[0]?.[2]).toBe('<html>down</html>')
    })

    test('reports false instead of throwing when the network fails', async () => {
        stubGraph(async () => {
            throw new TypeError('fetch failed')
        })
        expect(await sendMetaEvent(event)).toBe(false)
    })
})

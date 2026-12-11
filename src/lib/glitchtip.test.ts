import { beforeEach, expect, mock, test } from 'bun:test'

const captureException = mock()

void mock.module('@sentry/nextjs', () => ({ captureException }))

const { reportPayloadError } = await import('./glitchtip')

type HookArgs = Parameters<typeof reportPayloadError>[0]

function payloadError(status?: number): HookArgs {
    return {
        error: Object.assign(new Error('boom'), { status }),
    } as unknown as HookArgs
}

beforeEach(() => {
    captureException.mockClear()
})

test.each([undefined, 500, 503])(
    'reports a Payload error with status %p',
    async status => {
        await reportPayloadError(payloadError(status))
        expect(captureException).toHaveBeenCalledTimes(1)
    }
)

test.each([400, 403, 404])(
    'ignores a Payload client error with status %p',
    async status => {
        await reportPayloadError(payloadError(status))
        expect(captureException).not.toHaveBeenCalled()
    }
)

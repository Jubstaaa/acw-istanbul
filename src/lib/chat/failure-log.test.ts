import { describe, expect, mock, test } from 'bun:test'

import { createFailureLog } from './failure-log'

function setup() {
    let clock = 0
    const log = mock<(message: string, error: unknown) => void>(() => {})
    const report = createFailureLog('chat: embedding search failed', {
        log,
        now: () => clock,
        windowMs: 1000,
    })
    return {
        advance: (ms: number) => (clock += ms),
        log,
        report,
    }
}

describe('createFailureLog', () => {
    test('logs the first failure with its error', () => {
        const { log, report } = setup()
        const error = new Error('inference down')

        report(error)

        expect(log).toHaveBeenCalledTimes(1)
        expect(log.mock.calls[0]).toEqual([
            'chat: embedding search failed',
            error,
        ])
    })

    test('stays quiet for repeat failures inside the window', () => {
        const { advance, log, report } = setup()

        report(new Error('1'))
        advance(500)
        report(new Error('2'))
        advance(499)
        report(new Error('3'))

        expect(log).toHaveBeenCalledTimes(1)
    })

    test('logs again once the window has passed, with the skipped count', () => {
        const { advance, log, report } = setup()

        report(new Error('1'))
        report(new Error('2'))
        report(new Error('3'))
        advance(1000)
        const error = new Error('4')
        report(error)

        expect(log).toHaveBeenCalledTimes(2)
        expect(log.mock.calls[1]).toEqual([
            'chat: embedding search failed (2 more since the last log)',
            error,
        ])
    })
})

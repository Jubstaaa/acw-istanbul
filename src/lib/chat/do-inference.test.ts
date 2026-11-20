import { afterEach, describe, expect, test } from 'bun:test'

import { inferenceConfigured } from './do-inference'

afterEach(() => {
    delete process.env.DO_INFERENCE_API_KEY
})

describe('inferenceConfigured', () => {
    test('reads the API key at call time, not at import', () => {
        expect(inferenceConfigured()).toBe(false)
        process.env.DO_INFERENCE_API_KEY = 'key'
        expect(inferenceConfigured()).toBe(true)
    })
})

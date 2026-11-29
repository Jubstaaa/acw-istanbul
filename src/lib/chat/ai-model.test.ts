import { afterEach, describe, expect, test } from 'bun:test'

import { resolveChatModel } from './ai-model'

afterEach(() => {
    delete process.env.DO_INFERENCE_CHAT_MODEL
})

describe('resolveChatModel', () => {
    test('uses the default model', () => {
        expect(resolveChatModel()).toMatchObject({ modelId: 'router:general' })
    })

    test('uses the model named by DO_INFERENCE_CHAT_MODEL', () => {
        process.env.DO_INFERENCE_CHAT_MODEL = 'other-model'

        expect(resolveChatModel()).toMatchObject({ modelId: 'other-model' })
    })
})

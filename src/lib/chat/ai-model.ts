import type { LanguageModel } from 'ai'

import { doInference, inferenceConfigured } from './do-inference'

const DEFAULT_CHAT_MODEL = 'router:general'

export function chatAvailable(): boolean {
    return inferenceConfigured()
}

export function resolveChatModel(): LanguageModel {
    return doInference(
        process.env.DO_INFERENCE_CHAT_MODEL || DEFAULT_CHAT_MODEL
    )
}

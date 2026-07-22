import type { LanguageModel } from 'ai'

import { doInference, inferenceConfigured } from './do-inference'

const CHAT_MODEL = 'llama3.3-70b-instruct'

export function chatAvailable(): boolean {
    return inferenceConfigured()
}

export function resolveChatModel(): LanguageModel {
    return doInference(CHAT_MODEL)
}

import type { LanguageModel } from 'ai'

import { doInference, inferenceConfigured } from './do-inference'

const CHAT_MODEL = 'openai-gpt-5-nano'

export function chatAvailable(): boolean {
    return inferenceConfigured()
}

export function resolveChatModel(): LanguageModel {
    return doInference(CHAT_MODEL)
}

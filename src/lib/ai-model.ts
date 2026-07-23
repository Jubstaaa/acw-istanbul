import type { LanguageModel } from 'ai'

import { doInference, inferenceConfigured } from './do-inference'

// Measured against llama3.3-70b-instruct on the same Turkish prompts: ~2s vs
// ~9s to a full answer, at $0.25/$0.87 per 1M tokens instead of $0.65/$0.65.
const CHAT_MODEL = 'llama-4-maverick'

export function chatAvailable(): boolean {
    return inferenceConfigured()
}

export function resolveChatModel(): LanguageModel {
    return doInference(CHAT_MODEL)
}

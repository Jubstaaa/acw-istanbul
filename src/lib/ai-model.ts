import { google } from '@ai-sdk/google'
import type { LanguageModel } from 'ai'

const GATEWAY = 'https://ai-gateway.vercel.sh/v1'

const CANDIDATES = [
    'google/gemini-2.5-flash-lite',
    'google/gemini-2.5-flash',
    'google/gemini-2.0-flash-lite',
    'google/gemini-2.0-flash',
]

const FALLBACK = 'google/gemini-2.5-flash-lite'

let cached: LanguageModel | null = null

export function chatAvailable() {
    return Boolean(
        process.env.GOOGLE_GENERATIVE_AI_API_KEY ||
        process.env.AI_GATEWAY_API_KEY ||
        process.env.VERCEL
    )
}

async function probe(model: string, key: string): Promise<boolean> {
    try {
        const res = await fetch(`${GATEWAY}/chat/completions`, {
            body: JSON.stringify({
                max_tokens: 1,
                messages: [{ content: 'ok', role: 'user' }],
                model,
            }),
            headers: {
                'Authorization': `Bearer ${key}`,
                'Content-Type': 'application/json',
            },
            method: 'POST',
            signal: AbortSignal.timeout(6000),
        })
        return res.ok
    } catch {
        return false
    }
}

export async function resolveChatModel(): Promise<LanguageModel> {
    if (cached) return cached

    const key = process.env.AI_GATEWAY_API_KEY
    if (key) {
        for (const model of CANDIDATES) {
            if (await probe(model, key)) {
                cached = model
                return cached
            }
        }
    }

    if (process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
        cached = google('gemini-flash-latest')
        return cached
    }

    cached = FALLBACK
    return cached
}

import { google } from '@ai-sdk/google'

// Prefer a direct Google Gemini key (free tier, works locally without Vercel).
// Otherwise fall back to a Vercel AI Gateway model string (free credits on Vercel).
export function chatModel() {
    if (process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
        return google('gemini-2.5-flash')
    }
    return 'google/gemini-2.5-flash'
}

export function chatAvailable() {
    return Boolean(
        process.env.GOOGLE_GENERATIVE_AI_API_KEY ||
            process.env.AI_GATEWAY_API_KEY ||
            process.env.VERCEL
    )
}

import { createOpenAICompatible } from '@ai-sdk/openai-compatible'

const baseURL =
    process.env.DO_INFERENCE_BASE_URL || 'https://inference.do-ai.run/v1'

export const doInference = createOpenAICompatible({
    apiKey: process.env.DO_INFERENCE_API_KEY ?? '',
    baseURL,
    name: 'digitalocean',
})

export function inferenceConfigured(): boolean {
    return Boolean(process.env.DO_INFERENCE_API_KEY)
}

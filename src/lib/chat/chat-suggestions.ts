import { generateText } from 'ai'

import { resolveChatModel } from './ai-model'
import { createFailureLog } from './failure-log'

const MAX_CHARS = 4000
const MAX_CHIP_CHARS = 60

const reportSuggestionFailure = createFailureLog(
    'chat: follow-up suggestions failed'
)

const PROMPT = {
    en: 'Write 3 short follow-up questions the visitor is most likely to ask next, in English.',
    tr: 'Ziyaretçinin sırada sorması en olası 3 kısa takip sorusunu Türkçe yaz.',
}

// The model is chatty by nature, so anything that is not a plain question line
// (numbering, bullets, quotes, a stray preamble) is stripped rather than trusted.
function parseSuggestions(raw: string): string[] {
    return raw
        .split('\n')
        .map(line =>
            line
                .replace(/^\s*(?:[-*•]|\d+[.)])\s*/, '')
                .replace(/^["'“”]+|["'“”]+$/g, '')
                .trim()
        )
        .filter(line => line.length > 0 && line.length <= MAX_CHIP_CHARS)
        .filter(line => !line.includes('](') && !line.includes('http'))
        .slice(0, 3)
}

// The chips travel with the answer they belong to, so this runs after the reply
// is already in hand: a failure here costs the visitor the chips, never the
// answer.
export async function suggestFollowUps(options: {
    answer: string
    locale: string
    question: string
}): Promise<string[]> {
    const lang = options.locale === 'en' ? 'en' : 'tr'

    try {
        const { text } = await generateText({
            maxOutputTokens: 150,
            model: resolveChatModel(),
            prompt: [
                `Question: ${options.question.slice(0, MAX_CHARS)}`,
                `Answer: ${options.answer.slice(0, MAX_CHARS)}`,
            ].join('\n\n'),
            system: [
                'You suggest follow-up questions for a visitor chatting with the ACW İstanbul advertising agency assistant.',
                PROMPT[lang],
                'Each question must be answerable by the agency (services, prices, process, references, team, contact, blog).',
                'Output only the questions, one per line, no numbering, no quotes, max 8 words each.',
                'Never repeat the question that was just asked.',
            ].join(' '),
            temperature: 0.8,
        })

        return parseSuggestions(text)
    } catch (error) {
        reportSuggestionFailure(error)
        return []
    }
}

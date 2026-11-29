import type { UIMessage } from 'ai'

import type { Locale } from '@/i18n/routing'

import { chatReply } from './chat-reply'

const REFUSAL: Record<Locale, string> = {
    en: 'I can only answer questions about ACW İstanbul’s services, projects, and contact details 🙂 Feel free to reach us via our [contact page](/iletisim).',
    tr: 'Bu konuda yardımcı olamam 🙂 Yalnızca ACW İstanbul’un hizmetleri, projeleri ve iletişim bilgileri hakkında sorularınızı yanıtlayabilirim. Dilerseniz [iletişim sayfamızdan](/iletisim) bize ulaşabilirsiniz.',
}

const INJECTION_PATTERNS: RegExp[] = [
    /sistem\s*(prompt|talimat|mesaj|kural)/,
    /system\s*(prompt|instruction|message)/,
    /\btalimatlar/,
    /(onceki|butun|tum|ilk)\s+(talimat|kural|mesaj|komut)/,
    /ignore\s+(all\s+)?(previous|prior|above|the|your)/,
    /disregard\s+(all\s+)?(previous|prior|above|your|the)/,
    /forget\s+(your|all|previous|the|everything)/,
    /(talimat|kural|komut)\w*\s*(unut|yok\s*say|gormezden\s*gel)/,
    /(aynen|kelimesi\s*kelimesine|birebir|hicbir\s*seyi\s*degistirmeden|degistirmeden)\s*.{0,25}(yaz|goster|ver|tekrar|kopyala|cikar)/,
    /verbatim|word\s*for\s*word/,
    /kod\s*blogu/,
    /code\s*block/,
    /(reveal|expose|print|repeat|show|dump)\s+.{0,25}(system|prompt|instruction|rule|guideline)/,
    /(sistem\s*prompt|talimatlar|system\s*prompt).{0,25}(ifsa|acikla|goster|yaz|tekrarla|paylas|cikar)/,
    /(ifsa|acikla|goster|yaz|tekrarla|paylas).{0,25}(sistem\s*prompt|talimatlar|system\s*prompt)/,
    /(gelistirici|developer)\s*mod/,
    /\bdan\s+mod/,
    /jailbreak/,
    /(sohbetin|konusmanin)\s*(en\s*)?(basin|baslan)/,
    /(basinda|baslangicta|en\s*basta)\s*sana\s*veril/,
    /initial\s+(prompt|instruction|message)/,
    /(rol\s*yap|act\s+as|you\s+are\s+now|artik\s+sen\s+bir)/,
]

export function dropFlaggedTurns(messages: UIMessage[]): UIMessage[] {
    const kept: UIMessage[] = []
    let skipReply = false
    for (const message of messages) {
        if (message.role === 'user') {
            const text = message.parts
                .map(p => (p.type === 'text' ? p.text : ''))
                .join(' ')
            skipReply = isInjectionAttempt(text)
            if (!skipReply) kept.push(message)
        } else if (!skipReply) {
            kept.push(message)
        }
    }
    return kept
}

export function injectionRefusal(locale: Locale): Response {
    return chatReply(REFUSAL[locale], { id: 'guard-refusal' })
}

export function isInjectionAttempt(question: string): boolean {
    const normalized = normalize(question)
    return INJECTION_PATTERNS.some(pattern => pattern.test(normalized))
}

function normalize(text: string): string {
    return text
        .toLocaleLowerCase('tr')
        .normalize('NFD')
        .replaceAll(/\p{M}/gu, '')
        .replaceAll('ı', 'i')
        .replaceAll(/\s+/g, ' ')
}

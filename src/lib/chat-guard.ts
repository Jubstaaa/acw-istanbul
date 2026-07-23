import { createUIMessageStream, createUIMessageStreamResponse } from 'ai'

const REFUSAL: Record<'tr' | 'en', string> = {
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
    /\bdan\b\s*mod/,
    /jailbreak/,
    /(sohbetin|konusmanin)\s*(en\s*)?(basin|baslan)/,
    /(basinda|baslangicta|en\s*basta)\s*sana\s*veril/,
    /initial\s+(prompt|instruction|message)/,
    /(rol\s*yap|act\s+as|you\s+are\s+now|artik\s+sen\s+bir)/,
]

function normalize(text: string): string {
    return text
        .toLocaleLowerCase('tr')
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/ı/g, 'i')
        .replace(/\s+/g, ' ')
}

function detectLocale(text: string): 'tr' | 'en' {
    if (
        /[çğıöşü]/i.test(text) ||
        /\b(ve|bir|için|nasıl|nedir|merhaba|selam|hizmet)\b/i.test(text)
    ) {
        return 'tr'
    }
    if (
        /\b(the|you|your|please|write|ignore|system|hello|what|how)\b/i.test(
            text
        )
    ) {
        return 'en'
    }
    return 'tr'
}

// The widget is the only legitimate caller and browsers always send Origin on a
// fetch POST, so anything else (another site embedding the endpoint, or a bare
// script) is rejected before it can spend inference budget.
export function sameOrigin(req: Request): boolean {
    const origin = req.headers.get('origin')
    if (!origin) return false
    const allowed = [process.env.NEXT_PUBLIC_SITE_URL, 'http://localhost:3000']
        .filter(Boolean)
        .map(url => {
            try {
                return new URL(url as string).origin
            } catch {
                return ''
            }
        })
    return allowed.includes(origin)
}

export function isInjectionAttempt(question: string): boolean {
    const normalized = normalize(question)
    return INJECTION_PATTERNS.some(pattern => pattern.test(normalized))
}

export function injectionRefusal(question: string): Response {
    const text = REFUSAL[detectLocale(question)]
    const stream = createUIMessageStream({
        execute: ({ writer }) => {
            const id = 'guard-refusal'
            writer.write({ id, type: 'text-start' })
            writer.write({ delta: text, id, type: 'text-delta' })
            writer.write({ id, type: 'text-end' })
        },
    })
    return createUIMessageStreamResponse({ stream })
}

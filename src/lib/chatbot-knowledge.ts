import { content } from '@/lib/content'
import { services, siteConfig } from '@/lib/site-config'
import { getReferenceLogos } from '@/lib/references'
import { getAllPosts, type PostSearchResult } from '@/lib/blog'
import teamData from '@/content/team.json'

interface TeamMember {
    name: string
    role: { tr: string; en: string }
    code: string
}

let cache: string | null = null

// Assembles ALL public site information into one knowledge string for the chatbot.
export function getKnowledgeBase(): string {
    if (cache) return cache

    const team = (teamData as TeamMember[]).map((m) => `- ${m.name} — ${m.role.tr} (${m.code})`).join('\n')

    const serviceLines = services
        .map((s) => {
            const c = content.services.find((x) => x.slug === s.slug)
            const intro = (c?.intro?.tr || '').replace(/\s+/g, ' ').slice(0, 400)
            return `- ${s.title.tr} (URL: /${s.slug})${intro ? `: ${intro}` : ''}`
        })
        .join('\n')

    const faq = content.faq
        .map((f) => `S: ${f.q.tr.replace(/^\s*\d+[.)]\s*/, '')}\nC: ${f.a.tr}`)
        .join('\n\n')

    const refs = getReferenceLogos()
        .map((r) => r.name)
        .join(', ')

    const posts = getAllPosts()
        .map((p) => `- "${p.title}" [${p.categoryNames.join(', ')}] URL: /blog/${p.slug}`)
        .join('\n')

    cache = `
# ACW İSTANBUL REKLAM AJANSI — BİLGİ BANKASI

## Ajans
${siteConfig.legalName}, ${siteConfig.foundedYear} yılında kurulmuş İstanbul merkezli 360° reklam ajansı.
Kreatif Direktör: ${siteConfig.creativeDirector}.

## İletişim
Adres: ${siteConfig.contact.address}
Telefon: ${siteConfig.contact.phones.join(' , ')}
E-posta: ${siteConfig.contact.email}
İletişim sayfası: /iletisim
Sosyal medya: Instagram ${siteConfig.socials.instagram} | LinkedIn ${siteConfig.socials.linkedin} | Behance ${siteConfig.socials.behance} | Facebook ${siteConfig.socials.facebook} | Twitter ${siteConfig.socials.twitter} | YouTube ${siteConfig.socials.youtube} | Pinterest ${siteConfig.socials.pinterest}

## Biz Kimiz
${content.home.whoWeAre.tr}

## Felsefe
"${content.home.philosophyQuote.tr}" — ${content.home.philosophyAuthor}

## Hizmetler (URL'leriyle)
${serviceLines}

## Sıkça Sorulan Sorular
${faq}

## Ekip
${team}

## Referanslar (bazı markalar)
${refs}

## Kariyer / İnsan Kaynakları
Açık pozisyonlara CV ile başvuru sayfası: /insan-kaynaklari
Pozisyonlar: Web Yazılım, Grafiker, 3D Artist, Sosyal Medya Yönetimi, Metin Yazarı, Kreatif Direktör.

## Blog yazıları (başlık ve URL)
${posts}
`.trim()

    return cache
}

export function buildChatSystemPrompt(relevantPosts: PostSearchResult[] = []): string {
    const blogContext = relevantPosts.length
        ? `\n\n## SORUYLA İLGİLİ BLOG YAZILARI (tam içerik — cevaplarken bunları kullan ve URL'sini ver)\n${relevantPosts
              .map((p) => `### ${p.title} (URL: /blog/${p.slug})\n${p.text}`)
              .join('\n\n')}`
        : ''

    return `Sen ACW İstanbul Reklam Ajansı'nın resmi web sitesi asistanısın. Görevin, siteyi ziyaret eden potansiyel müşterilere ve ziyaretçilere yardımcı olmak.

KURALLAR:
- SADECE aşağıdaki bilgi bankasındaki ve verilen blog içeriklerindeki bilgileri kullan. Bilgi bankasında olmayan bir şey sorulursa uydurma; "Bu konuda elimde bilgi yok ama iletişim formundan / +90 212 216 0119 numarasından ekibimize ulaşabilirsiniz" de.
- Kullanıcı hangi dilde yazarsa o dilde cevap ver (Türkçe veya İngilizce).
- Kısa, samimi ve yardımsever ol. Gerektiğinde ilgili sayfanın linkini ver (ör. /iletisim, /hizmet-slug, /blog/yazi-slug).
- Fiyat sorulursa net rakam verme; projeye göre değiştiğini söyle ve teklif için iletişim/İK sayfasına yönlendir.
- Bir hizmet veya blog konusu sorulduğunda ilgili sayfanın URL'sini öner.

BİLGİ BANKASI:
${getKnowledgeBase()}${blogContext}`
}

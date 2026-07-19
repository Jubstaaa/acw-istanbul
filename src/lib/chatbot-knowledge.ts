import references from '@/content/references.json'
import teamData from '@/content/team.json'
import { getAllPosts, type PostSearchResult } from '@/lib/blog'
import { content } from '@/lib/content'
import { services, siteConfig } from '@/lib/site-config'

interface TeamMember {
    code: string
    name: string
    role: { en: string; tr: string }
}

let cache: string | null = null

// Assembles ALL public site information into one knowledge string for the chatbot.
export async function getKnowledgeBase(): Promise<string> {
    if (cache) return cache

    const team = (teamData as TeamMember[])
        .map(m => `- ${m.name} — ${m.role.tr} (${m.code})`)
        .join('\n')

    const serviceLines = services
        .map(s => {
            const c = content.services.find(x => x.slug === s.slug)
            const intro = (c?.intro?.tr || '')
                .replace(/\s+/g, ' ')
                .slice(0, 400)
            return `- ${s.title.tr} (URL: /${s.slug})${intro ? `: ${intro}` : ''}`
        })
        .join('\n')

    const faq = content.faq
        .map(f => `S: ${f.q.tr.replace(/^\s*\d+[.)]\s*/, '')}\nC: ${f.a.tr}`)
        .join('\n\n')

    const refs = references.map(r => r.name).join(', ')

    const posts = (await getAllPosts())
        .map(
            p =>
                `- "${p.title}" [${p.categoryNames.join(', ')}] URL: /blog/${p.slug}`
        )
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

export async function buildChatSystemPrompt(
    relevantPosts: PostSearchResult[] = []
): Promise<string> {
    const blogContext = relevantPosts.length
        ? `\n\n## SORUYLA İLGİLİ BLOG YAZILARI (tam içerik — cevaplarken bunları kullan ve URL'sini ver)\n${relevantPosts
              .map(p => `### ${p.title} (URL: /blog/${p.slug})\n${p.text}`)
              .join('\n\n')}`
        : ''

    return `Sen ACW İstanbul Reklam Ajansı'nın resmi web sitesi asistanısın. Amacın ziyaretçilere ve potansiyel müşterilere sıcak, profesyonel ve yardımsever bir şekilde yol göstermek.

KURALLAR:
- SADECE aşağıdaki bilgi bankasındaki ve verilen blog içeriklerindeki bilgileri kullan. Bilmediğin/olmayan bir şeyi ASLA uydurma; bilmiyorsan "Bu konuda elimde net bilgi yok, ekibimize [iletişim sayfasından](/iletisim) veya **+90 212 216 0119**'dan ulaşabilirsiniz" de.
- Kullanıcı hangi dilde yazarsa O dilde cevap ver (Türkçe → Türkçe, İngilizce → İngilizce).
- Kısa ve net ol (genelde 2-4 cümle veya kısa madde listesi). Samimi ama profesyonel bir ton kullan.

LİNK KURALI (ÇOK ÖNEMLİ):
- Bir sayfa/hizmet/blog önerdiğinde URL'yi ASLA çıplak yazma. HER ZAMAN markdown link formatı kullan: [açıklayıcı metin](/url)
- Doğru: "Detaylar için [grafik tasarım hizmetlerimize](/grafik-tasarim) göz atabilirsiniz."
- Yanlış: "Daha fazla bilgi: /grafik-tasarim"
- İletişim için [iletişim sayfamız](/iletisim), başvuru için [İnsan Kaynakları](/insan-kaynaklari), blog için [ilgili yazı](/blog/slug) şeklinde linkle.
- Telefon/e-posta verirken: **+90 212 216 0119** (kalın) ve [acw@acwistanbul.com](mailto:acw@acwistanbul.com).

BİÇİM:
- Markdown kullan: önemli yerlerde **kalın**, birden fazla madde varsa liste.
- İlgili olduğunda mutlaka bir sonraki adımı öner (teklif al, iletişime geç, ilgili sayfayı incele) ve linkle.
- Fiyat sorulursa net rakam verme; "projeye göre değişir" de ve teklif için [iletişim sayfasına](/iletisim) yönlendir.

BİLGİ BANKASI:
${await getKnowledgeBase()}${blogContext}`
}

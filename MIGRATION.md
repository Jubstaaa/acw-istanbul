# ACW İstanbul — Eski Site vs. Yeni Site Diff Raporu

Eski site (CodeIgniter ana site + ayrı WordPress blog) tek bir Next.js projesine taşındı. Bu belge, geçişte ne değiştiğini ve yeni sistemin artılarını özetler.

## 1. Mimari — En büyük değişiklik

|            | Eski                    | Yeni                     |
| ---------- | ----------------------- | ------------------------ |
| Ana site   | CodeIgniter (PHP)       | Next.js 16 (App Router)  |
| Blog       | Ayrı WordPress kurulumu | Aynı proje içinde MDX    |
| Sunucu     | PHP hosting (Plesk/FTP) | Vercel (serverless/edge) |
| Kod tabanı | 2 ayrı sistem           | Tek repo, tek deploy     |

En kritik kazanım: iki ayrı sistem (PHP ana site + WP blog) **tek bir Next.js projesinde** birleşti. Artık iki panel, iki güncelleme, iki güvenlik yüzeyi yok. 222 blog yazısı WordPress'ten çekilip **statik MDX'e** (Velite data layer) dönüştürüldü — blog için artık ayakta duran bir WP + MySQL yok.

## 2. Teknoloji Stack'i

- **Next.js 16 + React 19 + TypeScript** — tip güvenli, tek dil (PHP + jQuery karışımı yerine)
- **Tailwind v4** — inline/spagetti CSS yerine tutarlı tasarım sistemi
- **Velite** — blog MDX'i build anında derleniyor, runtime'da DB sorgusu yok
- **next-intl** — TR (default) + EN (`/en`) çok dilli altyapı; eski WP çevirisi yerine gerçek route bazlı i18n
- **Bun** — npm'e göre çok daha hızlı kurulum/build
- **Framer Motion** — animasyonlar
- **Vercel AI SDK** — chatbot (eskide yoktu)

## 3. Hız / Performans (en somut fark)

- **DB yok = anlık sayfa:** Eskide her istekte PHP + MySQL çalışıyordu. Şimdi sayfalar build'de üretiliyor (SSG), blog MDX statik. Çoğu sayfa CDN'den anında geliyor.
- **Hero videosu 8.3MB → 3MB** (ffmpeg ile sıkıştırıldı)
- **LCP optimizasyonu:** poster görseli `priority` Image olarak LCP elementi; video ilk boyamadan 500ms sonra yükleniyor — ilk açılış hızlı
- **mp3 `preload=none`**, tüm media `public/media` toplam 7.1MB — hafif
- **Edge/CDN dağıtımı** — Vercel global cache

## 4. SEO (eskiye göre büyük atlama)

- **Locale-aware canonical + hreflang** (TR/EN doğru sinyal)
- **Structured data / JSON-LD** — Organization, Video, Collection, Person, blog şemaları
- **Dinamik `sitemap.ts` + `robots.ts`** (WP'nin eklenti bağımlı sitemap'i yerine kod ile)
- **OG image + og:site_name + og:locale:alternate**
- **RSS feed** (`/blog/rss.xml`)
- **Env bazlı canonical domain**, uzun description'lar otomatik kırpılıyor
- Favicon/logo App Router convention ile

## 5. Yeni Özellikler (eskide olmayan)

- 🤖 **AI Chatbot** — Gemini (Vercel AI Gateway free tier), site + blog RAG'li bilgi tabanıyla ziyaretçiye cevap veriyor
- 📄 **İnsan Kaynakları CV formu** (Resend ile mail) + **Sunum Kataloğu PDF**
- 🎵 Arka plan müziği (equalizer ikon, gerçek gesture'da başlıyor, localStorage opt-out)
- 🍪 Çerez banner, WhatsApp + scroll-top butonları, GTM/GA analytics (env ile)
- 9 hizmet sayfası, ekip (18 gerçek bio+foto), 216 referans logosu, kurumsal sayfalar

## 6. Güvenlik

- **In-memory IP rate limit** — chat 30/dk, contact 5/dk, careers 3/5dk
- **Honeypot + Zod validasyon** (lokalize hata mesajları, TR/EN)
- WordPress'in klasik saldırı yüzeyi (eklenti/tema açıkları, wp-admin brute-force) **tamamen ortadan kalktı** — statik + serverless

## 7. İçerik Disiplini

Eski sitenin **birebir gerçek** içeriği taşındı — uydurma/otomatik çeviri yok. Metinler CodeIgniter kaynağından + WP REST API'den + canlı `/en`'den alındı. Hero slider bile gerçek ("Logoyu bi tık büyütsek mi? — Müşteri").

## 8. Menü Paritesi

Eski sitedeki tüm menü öğeleri yeni sitede birebir mevcut:

| Eski menü                              | Yeni sitede             |
| -------------------------------------- | ----------------------- |
| Ekip, Biz Kimiz, Neler Yapıyoruz       | ✅                      |
| Referanslar, İletişim, S.S.S.          | ✅                      |
| Sunum Kataloğu, İnsan Kaynakları       | ✅                      |
| Blog                                   | ✅ (222 yazı MDX)       |
| BT Hizmetleri                          | ✅ (dinamik service)    |
| ~~Portfolyo~~                          | Eski sitede de yok      |

> Not: Eski sitede portfolyoya giden hiçbir menü ya da iç link yok; `assets/portfolio` klasörü öksüz (kullanılmayan) asset. İş örnekleri "Referanslar" üzerinden gösteriliyor.

---

## Özet — Net Artılar

- ✅ İki sistem → **tek proje**, tek deploy, tek bakım
- ✅ PHP+MySQL runtime → **statik + serverless**, çok daha hızlı
- ✅ WP güvenlik yüzeyi → **sıfır** (rate limit + honeypot + zod)
- ✅ Eklenti bağımlı SEO → **kod ile tam kontrol** (JSON-LD, hreflang, sitemap, RSS)
- ✅ Tek dil PHP → **TypeScript tip güvenliği**
- ✅ Yeni: AI chatbot, CV formu, modern animasyonlu tasarım, gerçek i18n

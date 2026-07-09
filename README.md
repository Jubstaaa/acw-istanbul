# ACW İstanbul — acwistanbul.com

Eski PHP (CodeIgniter) ana site + ayrı WordPress blog, **tek bir modern Next.js projesinde** birleştirildi. Kurumsal site ve blog artık aynı tasarım sistemini ve kod tabanını paylaşıyor.

## Tech Stack

- **Next.js 16** (App Router, Turbopack) + **TypeScript**
- **Tailwind CSS v4** (design tokens `src/app/globals.css` içinde)
- **next-intl** — TR (varsayılan, öneksiz) + EN (`/en`) i18n
- **Framer Motion** — scroll reveal, sayaç, mobil menü animasyonları
- **react-hook-form + zod** — iletişim/teklif formu
- **Resend** — form e-posta gönderimi (`app/api/contact`)
- **MDX + react-markdown** — 222 blog yazısı statik (SSG)
- **ESLint + Prettier** (4-space, single quote, no semicolon)

## Yapı

```
src/
├── app/[locale]/          # tüm sayfalar (tr/en), slug'lar orijinalle birebir
│   ├── page.tsx           # anasayfa
│   ├── [service]/         # 9 hizmet sayfası (data-driven)
│   ├── hakkimizda, ekip, referanslar, neler-yapiyoruz, iletisim, ...
│   └── blog/              # liste, [slug] detay, kategori/[slug]
├── app/api/contact/       # form gönderimi (Resend)
├── components/            # ui / layout / sections / blog / contact
├── content/
│   ├── blog/*.mdx         # WordPress'ten import edilmiş 222 yazı
│   ├── categories.json
│   └── site-content.json  # kurumsal/hizmet/SSS/gizlilik metinleri (TR+EN)
├── lib/                   # site-config, content, blog, utils, fonts
├── i18n/                  # next-intl routing/navigation/request
└── messages/{tr,en}.json  # UI metinleri
```

## Geliştirme

```bash
npm install
cp .env.example .env.local   # Resend anahtarını girin (opsiyonel)
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
npm run lint
```

## İçerik güncelleme

- **Blog:** yeni yazı = `src/content/blog/<slug>.mdx` (frontmatter: title, date, excerpt, categories, cover…).
  Eski WordPress'ten yeniden import: `node scripts/import-blog.mjs`.
- **Kurumsal/hizmet metinleri:** `src/content/site-content.json`.
- **Hizmet listesi / menü / iletişim:** `src/lib/site-config.ts`.

## SEO

- Tüm eski slug'lar korundu (TR top-level, EN `/en` önekli), eski EN slug'ları için `next.config.ts` redirect'leri.
- `app/sitemap.ts`, `app/robots.ts`, sayfa bazlı `metadata`, blog + SSS için JSON-LD.

## Deploy

Vercel'e hazır. `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM` ortam değişkenlerini ekleyin.

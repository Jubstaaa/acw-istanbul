import type { Metadata } from 'next'

import { setRequestLocale } from 'next-intl/server'

import { PageHero } from '@/components/layout/page-hero'
import { SubpagePanel } from '@/components/layout/subpage-panel'
import { MarkedText } from '@/components/ui/marked-text'
import { Reveal } from '@/components/ui/reveal'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { content, pick } from '@/lib/content'
import { localizedAlternates } from '@/lib/seo'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    const l = locale as Locale
    return {
        alternates: localizedAlternates(locale as Locale, '/neler-yapiyoruz'),
        description: pick(content.home.whatWeDoIntro, l)
            .replace(/\s+/g, ' ')
            .slice(0, 155),
        title: l === 'en' ? 'What We Do' : 'Neler Yapıyoruz',
    }
}

// Legacy /neler-yapiyoruz card copy — structure and line breaks match the old
// page exactly (which differs from the homepage panel: no "Bu yüzden…" line,
// single-line "Kurumsal kimlik mi lazım? Ürün lansmanı mı?", flowing
// paragraphs instead of split lines).
const COPY = {
    en: {
        areasHeading: 'OUR EXPERTISE',
        callout:
            "We work professionally. If your brand name appears somewhere, that's our business. From business cards to corporate films, from catalogs to mobile apps — every detail is on our radar.",
        calloutLead: '**This is important for you to know:**',
        finale: [
            '**But if you say:**',
            '"I need a team that thinks, creates and takes ownership for my brand"... Then we\'re here.',
            "**Acwistanbul — plenty of ideas, coffee's ready, let's get to work.**",
        ],
        lead: 'We work very hard to succeed...',
        p1: '"Working hard" for us doesn\'t just mean overtime; it means creating, solving, making people think, making them feel.',
        p2: "Let's admit it: we started with 10 fingers, now we don't even know which finger does what. We build brands, develop strategies, design sales-focused campaigns, handle PR, produce content, establish digital presence, fly high in design... And sometimes we make coffee too. But that's just for us.",
        p3: '**Need corporate identity? Product launch?**',
        p4: 'Campaigns, catalogs, social media, websites, commercials, drone shots, logo design, documentaries, VR experiences, billboards, packaging design, TikTok scripts... We do it all. All from our own kitchen. And yes, in that kitchen we ask every day "what are we cooking today?" The menu changes but the flavor remains constant.',
        quotes: [
            '💬 "We need a catalog but don\'t overcomplicate it, okay?"',
            '💬 "How much for a website but keep it super simple..."',
            '💬 "We want a logo but our nephew drew something we\'d like it to resemble..."',
            '💬 "We\'re thinking about a commercial but the budget is a bit... well..."',
        ],
        quotesTail:
            'If you say... Our answers might come with lots of winks, little sleep and slight smiles. 😊',
        strengthen: 'Strengthen Your Brand with ACW Istanbul',
    },
    tr: {
        areasHeading: 'HİZMET ALANLARIMIZ',
        callout:
            'Biz kurumsal çalışırız. Markanızın adının geçtiği her noktaya elimiz değiyorsa, o iş bizim işimizdir. Kartvizitten kurumsal filme, katalogdan mobil uygulamaya kadar her detay bizim radarımızda.',
        calloutLead: '**Şunu bilmeniz önemli:**',
        finale: [
            '**Ama eğer;**',
            '“Markam için düşünen, üreten, sahiplenen bir ekip lazım” diyorsanız… O zaman biz buradayız.',
            '**Acwistanbul – fikir çok, kahve hazır, işe başlıyoruz.**',
        ],
        lead: 'Başarılı olmak için çoook çalışıyoruz...',
        p1: '“Çok çalışmak” bizde sadece mesai uzatmak demek değil; yaratmak, çözmek, düşündürmek, hissettirmek demek.',
        p2: 'İtiraf edelim: 10 parmağımızla başladık, şimdi hangi parmak hangi işi yapıyor biz de tam bilmiyoruz. Marka yaratıyoruz, strateji kurguluyoruz, satış odaklı kampanyalar tasarlıyoruz, PR yapıyoruz, içerik üretiyoruz, dijitalde var ediyoruz, tasarımda uçuyoruz... Arada kahve de yapıyoruz. Ama onu sadece kendimize.',
        p3: '**Kurumsal kimlik mi lazım? Ürün lansmanı mı?**',
        p4: 'Kampanya, katalog, sosyal medya, web sitesi, reklam filmi, drone çekimi, logo tasarımı, belgesel, VR deneyimi, billboard, kutu tasarımı, TikTok senaryosu… Hepsi bizde. Hepsi kendi mutfağımızdan. Ve evet, o mutfakta her gün “bugün ne pişiriyoruz?” diye soruyoruz. Menü değişiyor ama lezzet sabit.',
        quotes: [
            "💬 “Bize bi' katalog lazım ama çok kurcalamayın olur mu?”",
            '💬 “Web sitesi kaça çıkar ama böyle çok sade olacak…”',
            '💬 “Logo istiyoruz ama bizim yeğen bir şeyler çizmişti ona benzesin…”',
            '💬 “Reklam filmi düşünüyorduk ama bütçe biraz… e yani…”',
        ],
        quotesTail:
            'Derseniz… Cevaplarımız bol göz kırpmalı, az uykulu ve hafif tebessümlü olabilir. 😊',
        strengthen: 'ACW İstanbul ile Markanızı Güçlendirin',
    },
}

// Legacy .hizmet-grid cards — old order (no BT Hizmetleri), two-line labels.
const AREA_CARDS: { label: { en: string; tr: string }; slug: string }[] = [
    {
        label: { en: 'Brand Identity\nand Design', tr: 'Grafik\nTasarım' },
        slug: 'grafik-tasarim',
    },
    {
        label: { en: 'Social Media\nManagement', tr: 'Sosyal Medya\nYönetimi' },
        slug: 'sosyal-medya-yonetimi',
    },
    {
        label: {
            en: 'Web Design and\nE-Commerce Solutions',
            tr: 'Web Sitesi\nYazılım',
        },
        slug: 'web-tasarim-ve-e-ticaret-yazilim',
    },
    {
        label: {
            en: 'Promotional and\nCommercial Film',
            tr: 'Tanıtım ve\nReklam Filmi',
        },
        slug: 'tanitim-ve-reklam-filmi',
    },
    {
        label: {
            en: 'Content Strategy\nand SEO',
            tr: 'İçerik Yönetimi ve\nSEO Çalışmaları',
        },
        slug: 'icerik-yonetimi-ve-seo-calismalari',
    },
    {
        label: { en: 'AI-Powered\nSolutions', tr: 'Yapay\nZeka' },
        slug: 'yapay-zeka',
    },
    {
        label: { en: 'Commercial\nPhotography', tr: 'Reklam\nFotoğrafçılığı' },
        slug: 'reklam-fotografciligi',
    },
    {
        label: {
            en: 'Public Relations\nand Events',
            tr: 'PR ve\nOrganizasyon',
        },
        slug: 'pr-ve-organizasyon',
    },
]

export default async function WhatWeDoPage({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale: raw } = await params
    const locale = raw as Locale
    setRequestLocale(locale)

    const copy = COPY[locale] ?? COPY.tr
    const title = locale === 'en' ? 'What We Do' : 'Hizmetlerimiz'
    const heading = locale === 'en' ? 'What We Do' : 'Neler Yapıyoruz'
    const bodyClass =
        'text-[15px] leading-[1.8] font-light text-white/90 md:text-[19px]'

    return (
        <>
            <PageHero title={title} />

            <SubpagePanel
                heading={heading}
                after={
                    <Reveal className="mt-14 md:mt-[50px]" delay={0.12}>
                        {/* Legacy grid heading — 28.6px/900, 3px letter-spacing. */}
                        <h3 className="text-brand mb-[30px] text-center text-lg font-black tracking-[3px] uppercase md:text-[28.6px] md:leading-[1.3]">
                            {copy.areasHeading}
                        </h3>
                        <div className="grid grid-cols-2 gap-2.5 md:[grid-template-columns:repeat(auto-fill,minmax(240px,1fr))] md:gap-5">
                            {AREA_CARDS.map((card, i) => (
                                <Reveal key={card.slug} delay={0.03 * i}>
                                    <Link
                                        className="hover:bg-brand hover:text-ink-900 flex min-h-[80px] items-center justify-center rounded-[20px] border border-white/10 bg-white/5 p-4 text-center text-[13px] leading-snug font-semibold whitespace-pre-line backdrop-blur-[10px] transition-all duration-300 hover:-translate-y-2.5 hover:border-transparent hover:shadow-[0_20px_40px_rgba(255,233,0,0.2)] md:min-h-[100px] md:p-[25px] md:text-base"
                                        href={`/${card.slug}`}>
                                        {card.label[locale]}
                                    </Link>
                                </Reveal>
                            ))}
                        </div>
                    </Reveal>
                }>
                <p className={`mb-5 ${bodyClass}`}>{copy.lead}</p>
                <div className={`space-y-4 ${bodyClass}`}>
                    <p>{copy.p1}</p>
                    <p>{copy.p2}</p>
                </div>

                <h3 className="text-brand mt-8 mb-4 text-xl font-extrabold md:text-2xl">
                    {copy.strengthen}
                </h3>

                <div className={`space-y-4 ${bodyClass}`}>
                    <p>
                        <MarkedText text={copy.p3} />
                    </p>
                    <p>{copy.p4}</p>
                </div>

                <div className="border-brand/40 bg-brand/[0.07] mt-6 rounded-2xl border-l-4 p-5 md:p-6">
                    <p className={bodyClass}>
                        <span className="block">
                            <MarkedText text={copy.calloutLead} />
                        </span>
                        {copy.callout}
                    </p>
                </div>

                <div className={`mt-6 space-y-1 ${bodyClass}`}>
                    {copy.quotes.map(q => (
                        <p key={q}>{q}</p>
                    ))}
                    <p className="pt-3">{copy.quotesTail}</p>
                </div>

                {/* Legacy closing block — 22px wrapper. */}
                <div className="mt-8 space-y-1 text-[17px] leading-[1.8] font-light text-white/90 md:text-[22px]">
                    {copy.finale.map(line => (
                        <p key={line}>
                            <MarkedText text={line} />
                        </p>
                    ))}
                </div>
            </SubpagePanel>
        </>
    )
}

import type { Metadata } from 'next'
import Image from 'next/image'
import { setRequestLocale } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { localizedAlternates } from '@/lib/seo'
import references from '@/content/references.json'
import { PageHero } from '@/components/layout/page-hero'
import { SubpagePanel } from '@/components/layout/subpage-panel'
import { CTA } from '@/components/sections/cta'
import { Reveal } from '@/components/ui/reveal'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    return {
        title: locale === 'en' ? 'References' : 'Referanslar',
        description:
            locale === 'en'
                ? 'Brands that trust ACW İstanbul — a selection of clients across retail, hospitality, industry and more.'
                : 'ACW İstanbul’a güvenen markalar — perakende, otelcilik, sanayi ve daha fazlasından seçme referanslar.',
        alternates: localizedAlternates(locale as Locale, '/referanslar'),
    }
}

const INTRO: Record<Locale, string[]> = {
    tr: [
        '2000 yılından bu yana öyle sektörler gördük ki…\nBir gün inşaat şirketine katalog yaparken, ertesi gün kedi maması markası için jingle yazıyorduk.\nTekstilden ulaşıma, perakendeden bilişime kadar pek çok markaya dokunduk. Kimiyle bir kampanyalık, kimisiyle yıllardır devam eden uzun soluklu işlerimiz oldu.',
        'Aralarında kimler yok ki…\nApple, IBM, Carrefour, DESA, SUNNY, Kasar Dual, Ulusoy, Mövenpick, Hill’s, Develi Restoranları, Hâlen...\nEscarelle’den Forma Makina’ya, Prodor Plus Fransa’dan Diapro Medical’a, Rota Mobilya’dan Liven Mobilya’ya kadar; markaların kimliğini tasarladık, kampanyalarını kurguladık, bazen sadece sustuk ve “bu da bir stratejidir” dedik. 😊',
        'Hâlâ birlikte çalıştığımız pek çok marka var.\nPişman olan?\nBir-iki istisna dışında olmadı diyebiliriz.\nOnların da hikâyeleri bizde saklı... Ama kahvemizi içerken anlatabiliriz — isim vermeden, ama mimiklerimizle ipucu bırakarak. ☕😉',
        'Kısacası;\nİster butik bir başlangıç, ister kurumsal bir devinim…\nBize güvenen markaların sayısı arttıkça, biz daha çok çalıştık.\nVe her bir referansımız, bizim için bir başarı değil; bir ortaklık hikâyesi.',
    ],
    en: [
        'We’ve seen so many industries since 2000…\nOne day we were making a catalog for a construction company, the next we were writing a jingle for a cat food brand.\nFrom textiles to transportation, retail to tech, we’ve touched countless brands. Some for a single campaign, some for long, ongoing partnerships.',
        'And the names among them…\nApple, IBM, Carrefour, DESA, SUNNY, Kasar Dual, Ulusoy, Mövenpick, Hill’s, Develi Restaurants, and still counting...\nFrom Escarelle to Forma Makina, Prodor Plus France to Diapro Medical, Rota Mobilya to Liven Mobilya; we designed brand identities, built campaigns, and sometimes just stayed quiet and called it strategy. 😊',
        'We still work with plenty of these brands today.\nAny regrets?\nBarring one or two exceptions, not really.\nTheir stories stay with us... but we might share a hint over coffee — no names, just knowing smiles. ☕😉',
        'In short;\nWhether a boutique start-up or a corporate giant…\nThe more brands trusted us, the harder we worked.\nAnd every single reference is, for us, not just a success — it’s a partnership story.',
    ],
}

export default async function ReferencesPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale: raw } = await params
    const locale = raw as Locale
    setRequestLocale(locale)
    const logos = references

    return (
        <>
            <PageHero title={locale === 'en' ? 'References' : 'Referanslar'} />

            <SubpagePanel
                heading={locale === 'en' ? 'Our References' : 'Referanslarımız'}
                after={
                    <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:mt-14 md:grid-cols-4 md:gap-5">
                        {logos.map((logo, i) => (
                            <Reveal key={logo.src} delay={(i % 8) * 0.02} y={12}>
                                <a
                                    href={logo.href}
                                    target="_blank"
                                    rel="noopener noreferrer nofollow"
                                    title={logo.name}
                                    className="group border-brand/0 hover:border-brand flex h-28 items-center justify-center rounded-2xl border-2 bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl md:h-[150px]"
                                >
                                    <div className="relative h-16 w-full md:h-20">
                                        <Image
                                            src={logo.src}
                                            alt={logo.name}
                                            fill
                                            sizes="(max-width: 768px) 45vw, 220px"
                                            className="object-contain opacity-80 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                                        />
                                    </div>
                                </a>
                            </Reveal>
                        ))}
                    </div>
                }
            >
                <div className="space-y-5 text-[15px] leading-[1.9] whitespace-pre-line text-white/85 md:text-[17px]">
                    {INTRO[locale].map((p, i) => {
                        const lines = p.split('\n')
                        const [lead, ...rest] = lines
                        return (
                            <p key={i}>
                                <strong className="text-brand font-bold">{lead}</strong>
                                {rest.length > 0 && <br />}
                                {rest.join('\n')}
                            </p>
                        )
                    })}
                </div>
            </SubpagePanel>

            <CTA locale={locale} />
        </>
    )
}

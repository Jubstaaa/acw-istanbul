import { getLocale, getTranslations } from 'next-intl/server'
import Image from 'next/image'

import type { Locale } from '@/i18n/routing'

import { PageHero } from '@/components/page-hero/page-hero'
import { SubpagePanel } from '@/components/subpage-panel/subpage-panel'
import { LeadParagraphs } from '@/components/ui/lead-paragraphs'
import { Reveal } from '@/components/ui/reveal'
import { getReferences } from '@/lib/cms'

const INTRO: Record<Locale, string[]> = {
    en: [
        'We’ve seen so many industries since 2000…\nOne day we were making a catalog for a construction company, the next we were writing a jingle for a cat food brand.\nFrom textiles to transportation, retail to tech, we’ve touched countless brands. Some for a single campaign, some for long, ongoing partnerships.',
        'And the names among them…\nApple, IBM, Carrefour, DESA, SUNNY, Kasar Dual, Ulusoy, Mövenpick, Hill’s, Develi Restaurants, and still counting...\nFrom Escarelle to Forma Makina, Prodor Plus France to Diapro Medical, Rota Mobilya to Liven Mobilya; we designed brand identities, built campaigns, and sometimes just stayed quiet and called it strategy. 😊',
        'We still work with plenty of these brands today.\nAny regrets?\nBarring one or two exceptions, not really.\nTheir stories stay with us... but we might share a hint over coffee — no names, just knowing smiles. ☕😉',
        'In short;\nWhether a boutique start-up or a corporate giant…\nThe more brands trusted us, the harder we worked.\nAnd every single reference is, for us, not just a success — it’s a partnership story.',
    ],
    tr: [
        '2000 yılından bu yana öyle sektörler gördük ki…\nBir gün inşaat şirketine katalog yaparken, ertesi gün kedi maması markası için jingle yazıyorduk.\nTekstilden ulaşıma, perakendeden bilişime kadar pek çok markaya dokunduk. Kimiyle bir kampanyalık, kimisiyle yıllardır devam eden uzun soluklu işlerimiz oldu.',
        'Aralarında kimler yok ki…\nApple, IBM, Carrefour, DESA, SUNNY, Kasar Dual, Ulusoy, Mövenpick, Hill’s, Develi Restoranları, Hâlen...\nEscarelle’den Forma Makina’ya, Prodor Plus Fransa’dan Diapro Medical’a, Rota Mobilya’dan Liven Mobilya’ya kadar; markaların kimliğini tasarladık, kampanyalarını kurguladık, bazen sadece sustuk ve “bu da bir stratejidir” dedik. 😊',
        'Hâlâ birlikte çalıştığımız pek çok marka var.\nPişman olan?\nBir-iki istisna dışında olmadı diyebiliriz.\nOnların da hikâyeleri bizde saklı... Ama kahvemizi içerken anlatabiliriz — isim vermeden, ama mimiklerimizle ipucu bırakarak. ☕😉',
        'Kısacası;\nİster butik bir başlangıç, ister kurumsal bir devinim…\nBize güvenen markaların sayısı arttıkça, biz daha çok çalıştık.\nVe her bir referansımız, bizim için bir başarı değil; bir ortaklık hikâyesi.',
    ],
}

export async function ReferencesView() {
    const locale = (await getLocale()) as Locale
    const t = await getTranslations('references')
    const references = await getReferences(locale)

    return (
        <>
            <PageHero title={t('heroTitle')} />

            <SubpagePanel
                after={
                    <div className="mt-10 grid grid-cols-2 gap-4 md:mt-14 md:grid-cols-4 md:gap-5">
                        {references.map((logo, i) => (
                            <Reveal
                                delay={(i % 8) * 0.02}
                                key={logo.name}
                                y={12}>
                                <a
                                    className="group flex h-28 items-center justify-center rounded-2xl border-2 border-transparent bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#da251c] hover:shadow-xl md:h-[150px]"
                                    href={logo.href ?? undefined}
                                    rel="noopener noreferrer nofollow"
                                    target="_blank"
                                    title={logo.name}>
                                    <div className="relative h-16 w-full md:h-20">
                                        {logo.src && (
                                            <Image
                                                alt={logo.name}
                                                className="object-contain opacity-80 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                                                fill
                                                sizes="(max-width: 768px) 45vw, 220px"
                                                src={logo.src}
                                            />
                                        )}
                                    </div>
                                </a>
                            </Reveal>
                        ))}
                    </div>
                }
                heading={t('heading')}>
                <LeadParagraphs
                    className="space-y-5 text-[15px] leading-[1.6] font-light text-white/85 md:text-[17px]"
                    leadClassName="text-brand block font-bold"
                    leadLine={(_lines, i) => (i === 2 ? 1 : 0)}
                    paragraphs={INTRO[locale]}
                />
            </SubpagePanel>
        </>
    )
}

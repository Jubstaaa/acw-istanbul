import Image from 'next/image'

import { getLocale } from 'next-intl/server'

import { LeadParagraphs } from '@/components/ui/lead-paragraphs'
import { PanelBrand } from '@/components/ui/panel-brand'
import { Reveal } from '@/components/ui/reveal'
import type { Locale } from '@/i18n/routing'
import { getReferences } from '@/lib/cms'
import { findNav, mainNav } from '@/lib/site-config'

const INTRO: Record<Locale, string[]> = {
    en: [
        'Since 2000 we have seen such a range of sectors…\nOne day making a catalogue for a construction firm, the next writing a jingle for a cat-food brand.\nFrom textiles to transport, retail to IT, we have touched countless brands — some for a single campaign, others in long-running work spanning years.',
        'And who hasn’t been among them…\nApple, IBM, Carrefour, DESA, SUNNY, Kasar Dual, Ulusoy, Mövenpick, Hill’s, Develi Restaurants, and more…\nFrom Escarelle to Forma Makina, Prodor Plus France to Diapro Medical, Rota Mobilya to Liven Mobilya; we designed brand identities, crafted their campaigns, and sometimes simply stayed silent and said “that too is a strategy.” 😊',
        'There are still many brands we work with.\nAny regrets?\nAside from one or two exceptions, we can say no.\nTheir stories are kept with us too… but we can tell them over coffee — without names, leaving clues only with our expressions. ☕😉',
        'In short;\nWhether a boutique beginning or a corporate momentum…\nAs the number of brands trusting us grew, we worked harder.\nAnd every reference of ours is, for us, not a success but a partnership story.',
    ],
    tr: [
        '2000 yılından bu yana öyle sektörler gördük ki…\nBir gün inşaat şirketine katalog yaparken, ertesi gün kedi maması markası için jingle yazıyorduk.\nTekstilden ulaşıma, perakendeden bilişime kadar pek çok markaya dokunduk. Kimiyle bir kampanyalık, kimisiyle yıllardır devam eden uzun soluklu işlerimiz oldu.',
        'Aralarında kimler yok ki…\nApple, IBM, Carrefour, DESA, SUNNY, Kasar Dual, Ulusoy, Mövenpick, Hill’s, Develi Restoranları, Hâlen...\nEscarelle’den Forma Makina’ya, Prodor Plus Fransa’dan Diapro Medical’a, Rota Mobilya’dan Liven Mobilya’ya kadar; markaların kimliğini tasarladık, kampanyalarını kurguladık, bazen sadece sustuk ve “bu da bir stratejidir” dedik. 😊',
        'Hâlâ birlikte çalıştığımız pek çok marka var.\nPişman olan?\nBir-iki istisna dışında olmadı diyebiliriz.\nOnların da hikâyeleri bizde saklı... Ama kahvemizi içerken anlatabiliriz — isim vermeden, ama mimiklerimizle ipucu bırakarak. ☕😉',
        'Kısacası;\nİster butik bir başlangıç, ister kurumsal bir devinim…\nBize güvenen markaların sayısı arttıkça, biz daha çok çalıştık.\nVe her bir referansımız, bizim için bir başarı değil; bir ortaklık hikâyesi.',
    ],
}

const INTRO_LEAD_LINES: number[][] = [[], [0], [1], [0]]

export async function ReferenceMarquee() {
    const locale = (await getLocale()) as Locale
    const references = await getReferences(locale)
    const title = findNav(mainNav, '/referanslar').label[locale]

    return (
        <section
            className="relative bg-black bg-[url('https://acw.fra1.cdn.digitaloceanspaces.com/static/assets/images/bg-neler-yapiyoruz.webp')] bg-cover bg-left bg-no-repeat py-16 text-white md:py-24"
            id="referanslar">
            <PanelBrand />
            <div className="relative z-10 w-auto max-w-[calc(100vw-2rem)] px-4 pt-[120px] md:ml-[clamp(1rem,10.5vw,150px)] md:w-[min(1000px,calc(100vw-7rem))] md:max-w-none md:px-0">
                <Reveal>
                    <h2 className="divider-line text-brand w-full pb-0 text-[24px] leading-[30px] uppercase md:pl-[100px] md:text-[32px]">
                        {title}
                    </h2>
                    <LeadParagraphs
                        className="text-muted mt-4 space-y-4 text-[13px] leading-6 md:max-w-[850px] md:pl-[100px] md:text-base md:leading-6"
                        leadLine={(_lines, i) => INTRO_LEAD_LINES[i] ?? []}
                        paragraphs={INTRO[locale] ?? INTRO.tr}
                    />
                </Reveal>

                <ul className="mt-[35px] grid grid-cols-6 gap-1.5 md:ml-[100px] md:w-[85%] md:grid-cols-3 md:grid-cols-6 md:gap-5">
                    {references.map((logo, i) => (
                        <Reveal
                            key={logo.name}
                            as="li"
                            delay={(i % 12) * 0.02}
                            y={12}>
                            <a
                                className="group block aspect-square rounded-[5px] border border-transparent bg-white p-1 transition-colors duration-300 hover:border-[#da251c] md:rounded-[18px] md:p-2.5"
                                href={logo.href ?? undefined}
                                rel="noopener noreferrer nofollow"
                                target="_blank"
                                title={logo.name}>
                                <div className="relative h-full w-full">
                                    {logo.src && (
                                        <Image
                                            fill
                                            alt={logo.name}
                                            className="object-contain grayscale transition-all duration-300 group-hover:grayscale-0"
                                            sizes="(max-width: 768px) 30vw, 130px"
                                            src={logo.src}
                                        />
                                    )}
                                </div>
                            </a>
                        </Reveal>
                    ))}
                </ul>
            </div>
        </section>
    )
}

import Image from 'next/image'
import type { Locale } from '@/i18n/routing'
import { findNav, mainNav } from '@/lib/site-config'
import references from '@/content/references.json'
import { Reveal } from '@/components/ui/reveal'

const INTRO: Record<Locale, string[]> = {
    tr: [
        '2000 yılından bu yana öyle sektörler gördük ki… Bir gün inşaat şirketine katalog yaparken, ertesi gün kedi maması markası için jingle yazıyorduk. Tekstilden ulaşıma, perakendeden bilişime kadar pek çok markaya dokunduk. Kimiyle bir kampanyalık, kimisiyle yıllardır devam eden uzun soluklu işlerimiz oldu.',
        'Aralarında kimler yok ki… Apple, IBM, Carrefour, DESA, SUNNY, Kaşar Dual, Ulusoy, Mövenpick, Hill’s, Develi Restoranları, Hâlen… Escarelle’den Forma Makina’ya, Prodor Plus Fransa’dan Diapro Medical’a, Rota Mobilya’dan Liven Mobilya’ya kadar; markaların kimliğini tasarladık, kampanyalarını kurguladık, bazen sadece sustuk ve “bu da bir stratejidir” dedik. 😊',
        'Hâlâ birlikte çalıştığımız pek çok marka var. Pişman olan? Bir-iki istisna dışında olmadı diyebiliriz. Onların da hikâyeleri bizde saklı… Ama kahvemizi içerken anlatabiliriz — isim vermeden, ama mimiklerimizle ipucu bırakarak. ☕😉',
        'Kısacası; İster butik bir başlangıç, ister kurumsal bir devinim… Bize güvenen markaların sayısı arttıkça, biz daha çok çalıştık. Ve her bir referansımız, bizim için bir başarı değil; bir ortaklık hikâyesi.',
    ],
    en: [
        'Since 2000 we have seen such a range of sectors… One day making a catalogue for a construction firm, the next writing a jingle for a cat-food brand. From textiles to transport, retail to IT, we have touched countless brands — some for a single campaign, others in long-running work spanning years.',
        'And who hasn’t been among them… Apple, IBM, Carrefour, DESA, SUNNY, Kaşar Dual, Ulusoy, Mövenpick, Hill’s, Develi Restaurants, and more… From Escarelle to Forma Makina, Prodor Plus France to Diapro Medical, Rota Mobilya to Liven Mobilya; we designed brand identities, crafted their campaigns, and sometimes simply stayed silent and said “that too is a strategy.” 😊',
        'There are still many brands we work with. Any regrets? Aside from one or two exceptions, we can say no. Their stories are kept with us too… but we can tell them over coffee — without names, leaving clues only with our expressions. ☕😉',
        'In short; whether a boutique beginning or a corporate momentum… as the number of brands trusting us grew, we worked harder. And every reference of ours is, for us, not a success but a partnership story.',
    ],
}

export function ReferenceMarquee({ locale }: { locale: Locale }) {
    const title = findNav(mainNav, '/referanslar').label[locale]

    return (
        <section
            id="referanslar"
            className="relative bg-[url('/assets/images/bg-neler-yapiyoruz.jpg')] bg-black bg-cover bg-left bg-no-repeat py-16 text-white md:py-24"
        >
            <div className="pointer-events-none absolute inset-0 bg-ink-950/80" />
            <div className="container-x relative z-10">
                <Reveal>
                    <h2 className="divider-line w-full pb-3 text-[24px] leading-[30px] text-brand uppercase md:text-[32px]">
                        {title}
                    </h2>
                    <div className="mt-4 max-w-3xl space-y-3 text-[13px] leading-6 text-white/80 md:text-base md:leading-7">
                        {(INTRO[locale] ?? INTRO.tr).map((para, idx) => (
                            <p key={idx}>{para}</p>
                        ))}
                    </div>
                </Reveal>

                <ul className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 md:gap-4">
                    {references.map((logo, i) => (
                        <Reveal key={logo.name} delay={(i % 12) * 0.02} y={12}>
                            <li>
                                <a
                                    href={logo.href}
                                    target="_blank"
                                    rel="noopener noreferrer nofollow"
                                    title={logo.name}
                                    className="group block rounded-[18px] border border-transparent bg-white p-3 transition-colors duration-300 hover:border-[#da251c]"
                                >
                                    <div className="relative h-16 w-full md:h-20">
                                        <Image
                                            src={logo.src}
                                            alt={logo.name}
                                            fill
                                            sizes="(max-width: 768px) 30vw, 150px"
                                            className="object-contain grayscale transition-all duration-300 group-hover:grayscale-0"
                                        />
                                    </div>
                                </a>
                            </li>
                        </Reveal>
                    ))}
                </ul>
            </div>
        </section>
    )
}

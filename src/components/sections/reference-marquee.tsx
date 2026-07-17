import Image from 'next/image'
import type { Locale } from '@/i18n/routing'
import { findNav, mainNav } from '@/lib/site-config'
import references from '@/content/references.json'
import { Reveal } from '@/components/ui/reveal'

const INTRO = {
    tr: '2000 yılından bu yana yüzlerce markayla yol yürüdük; her biri bizim için bir başarı değil, bir ortaklık hikâyesi.',
    en: 'Since 2000 we have walked the road with hundreds of brands — every one of them a partnership story, not just a success.',
}

export function ReferenceMarquee({ locale }: { locale: Locale }) {
    const title = findNav(mainNav, '/referanslar').label[locale]

    return (
        <section
            id="referanslar"
            className="bg-[url('/assets/images/bg-neler-yapiyoruz.jpg')] bg-black bg-cover bg-left bg-no-repeat py-16 text-white md:py-24"
        >
            <div className="container-x">
                <Reveal>
                    <h2 className="divider-line w-full pb-3 text-[24px] leading-[30px] text-brand uppercase md:text-[32px]">
                        {title}
                    </h2>
                    <p className="mt-4 max-w-xl text-[13px] leading-6 text-muted md:text-base">
                        {INTRO[locale]}
                    </p>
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

import { faArrowRight } from '@fortawesome/free-solid-svg-icons'

import { Button } from '@/components/ui/button'
import { FaIcon } from '@/components/ui/fa-icon'
import { Link } from '@/i18n/navigation'

const CASE_STUDIES = [
    {
        descEn: 'Strong digital growth with social media and ad management.',
        descTr: 'Sosyal medya ve reklam yönetimi ile güçlü dijital büyüme.',
        stats: [
            {
                labelEn: 'Social Media Engagement',
                labelTr: 'Sosyal Medya Etkileşimi',
                value: '+%320',
            },
            {
                labelEn: 'Website Traffic',
                labelTr: 'Web Site Trafiği',
                value: '+%215',
            },
        ],
        title: 'Hacıbaba Pastaneleri',
    },
    {
        descEn: 'Increase in customer traffic with location-based ad strategies.',
        descTr: 'Lokasyon bazlı reklam stratejileri ile müşteri trafiğinde artış.',
        stats: [
            {
                labelEn: 'Store Visits',
                labelTr: 'Mağaza Ziyareti',
                value: '+%185',
            },
            {
                labelEn: 'Ad Performance',
                labelTr: 'Reklam Performansı',
                value: '+%162',
            },
        ],
        title: 'Prodor Plus',
    },
    {
        descEn: 'Global reach with B2B content and digital advertising strategies.',
        descTr: 'B2B içerik ve dijital reklam stratejileri ile global erişim.',
        stats: [
            {
                labelEn: 'Website Traffic',
                labelTr: 'Web Site Trafiği',
                value: '+%278',
            },
            {
                labelEn: 'Lead Growth',
                labelTr: 'Lead Artışı',
                value: '+%134',
            },
        ],
        title: 'Sampi10 Tekstil',
    },
]

export function CaseStudies({ isTr }: { isTr: boolean }) {
    return (
        <section className="w-full bg-white py-16 text-black">
            <div className="mx-auto max-w-7xl px-6 md:px-16">
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                    <div className="space-y-6 lg:col-span-4">
                        <div className="space-y-3">
                            <span className="text-xs font-bold tracking-[0.2em] text-[#FFB800] uppercase">
                                {isTr ? 'VAKA ÇALIŞMALARI' : 'CASE STUDIES'}
                            </span>
                            <h2 className="text-3xl leading-tight font-extrabold tracking-tight text-[#111111] md:text-4xl">
                                {isTr
                                    ? 'Sonuç Üreten Çalışmalar.'
                                    : 'Results-Driven Works.'}
                            </h2>
                            <p className="text-sm leading-relaxed text-gray-600 md:text-base">
                                {isTr
                                    ? 'Veri odaklı stratejilerimizle markaların büyümesine katkı sağlıyoruz.'
                                    : 'We contribute to the growth of brands with our data-driven strategies.'}
                            </p>
                        </div>

                        <div>
                            <Link href="/referanslar" target="_blank">
                                <Button className="inline-flex cursor-pointer items-center gap-3 rounded-xl bg-[#FFDE00] px-6 py-6 text-sm font-extrabold text-black shadow-sm transition-all hover:bg-[#e6c800]">
                                    <span>
                                        {isTr
                                            ? 'TÜM VAKA ÇALIŞMALARI'
                                            : 'ALL CASE STUDIES'}
                                    </span>
                                    <FaIcon
                                        className="size-4"
                                        icon={faArrowRight}
                                    />
                                </Button>
                            </Link>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:col-span-8">
                        {CASE_STUDIES.map((caseItem, index) => (
                            <div
                                className="flex flex-col justify-between space-y-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md"
                                key={index}>
                                <div className="space-y-2">
                                    <h3 className="text-lg font-extrabold text-[#111111]">
                                        {caseItem.title}
                                    </h3>
                                    <p className="text-xs leading-relaxed text-gray-600">
                                        {isTr
                                            ? caseItem.descTr
                                            : caseItem.descEn}
                                    </p>
                                </div>

                                <div className="space-y-4 border-t border-gray-100 pt-4">
                                    {caseItem.stats.map((stat, sIdx) => (
                                        <div className="space-y-0.5" key={sIdx}>
                                            <div className="text-2xl font-black text-[#111111]">
                                                {stat.value}
                                            </div>
                                            <div className="text-xs font-semibold text-gray-500">
                                                {isTr
                                                    ? stat.labelTr
                                                    : stat.labelEn}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

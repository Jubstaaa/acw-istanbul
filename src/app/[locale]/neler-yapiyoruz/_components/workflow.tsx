const STEPS = [
    {
        descEn: 'We analyze your brand, target audience, and needs.',
        descTr: 'Markanızı, hedef kitlenizi ve ihtiyaçlarınızı analiz ediyoruz.',
        step: '01',
        titleEn: 'Discovery & Analysis',
        titleTr: 'Keşif & Analiz',
    },
    {
        descEn: 'We determine the right strategy and make the plan for your brand.',
        descTr: 'Markanız için en doğru stratejiyi belirliyor ve planlamayı yapıyoruz.',
        step: '02',
        titleEn: 'Strategy & Planning',
        titleTr: 'Strateji & Planlama',
    },
    {
        descEn: 'We bring design, content, software, and production processes to life.',
        descTr: 'Tasarım, içerik, yazılım ve prodüksiyon süreçlerini hayata geçiriyoruz.',
        step: '03',
        titleEn: 'Production & Design',
        titleTr: 'Üretim & Tasarım',
    },
    {
        descEn: 'We launch projects and reach your target audience with ads.',
        descTr: 'Projeleri yayına alıyor ve reklamlarla hedef kitlenize ulaştırıyoruz.',
        step: '04',
        titleEn: 'Publishing & Ads',
        titleTr: 'Yayınlama & Reklam',
    },
    {
        descEn: 'We measure, analyze, and continuously improve the results.',
        descTr: 'Sonuçları ölçüyor, analiz ediyor ve sürekli olarak geliştiriyoruz.',
        step: '05',
        titleEn: 'Measurement & Development',
        titleTr: 'Ölçüm & Geliştirme',
    },
]

export function Workflow({ isTr }: { isTr: boolean }) {
    return (
        <section className="w-full bg-[#0d0d0d] py-14 text-white">
            <div className="mx-auto max-w-7xl px-6 md:px-16">
                <div className="mx-auto mb-6 max-w-2xl space-y-2 text-center">
                    <span className="text-xs font-bold tracking-[0.2em] text-[#FFDE00] uppercase">
                        {isTr ? 'ÇALIŞMA SÜRECİMİZ' : 'OUR WORKFLOW'}
                    </span>
                    <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
                        {isTr
                            ? 'Markanız İçin Doğru Adımları Atıyoruz.'
                            : 'Taking the Right Steps For Your Brand.'}
                    </h2>
                </div>

                <div className="relative pt-6 pb-2">
                    <div className="absolute top-[41px] right-[10%] left-[10%] z-0 hidden h-[2px] bg-white/15 lg:block"></div>

                    <div className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-3 lg:grid-cols-5">
                        {STEPS.map((item, index) => (
                            <div
                                className="flex flex-col items-center space-y-4 text-center"
                                key={index}>
                                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#FFDE00] bg-[#141414] text-sm font-extrabold text-[#FFDE00] shadow-md">
                                    {item.step}
                                </div>
                                <div className="space-y-1.5">
                                    <h3 className="text-base font-extrabold text-white">
                                        {isTr ? item.titleTr : item.titleEn}
                                    </h3>
                                    <p className="mx-auto max-w-[220px] text-xs leading-relaxed text-gray-400">
                                        {isTr ? item.descTr : item.descEn}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

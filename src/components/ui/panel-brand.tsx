import Image from 'next/image'

// Legacy panel branding — every dark homepage panel (#bizkimiz,
// #neler-yapiyoruz, #referanslar, #sss) renders the faded ACW logo at
// top-left plus the yellow slash (logo-seperaator.png) bleeding out of the
// panel's top edge (style.css: .transparent-logo / .separator).
export function PanelBrand() {
    return (
        <>
            <Image
                src="/assets/images/logo-transparent.png"
                alt=""
                aria-hidden="true"
                width={168}
                height={56}
                className="pointer-events-none absolute top-[50px] left-[15px] z-[5] md:top-[57px] md:left-[250px]"
            />
            <Image
                src="/assets/images/logo-seperaator.png"
                alt=""
                aria-hidden="true"
                width={106}
                height={119}
                className="pointer-events-none absolute top-0 left-[65%] z-[5] md:left-[500px]"
            />
        </>
    )
}

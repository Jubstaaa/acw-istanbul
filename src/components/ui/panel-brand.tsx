import Image from 'next/image'

// Legacy panel branding — every dark homepage panel (#bizkimiz,
// #neler-yapiyoruz, #referanslar, #sss) renders the faded ACW logo at
// top-left plus the yellow slash (logo-seperaator.png) bleeding out of the
// panel's top edge (style.css: .transparent-logo / .separator).
export function PanelBrand() {
    return (
        <>
            <Image
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute top-[50px] left-[15px] z-[5] md:top-[57px] md:left-[250px]"
                height={56}
                src="/assets/images/logo-transparent.png"
                width={168}
            />
            <Image
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-[65%] z-[5] md:left-[500px]"
                height={119}
                src="/assets/images/logo-seperaator.png"
                width={106}
            />
        </>
    )
}

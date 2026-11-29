import Image from 'next/image'

import { cdnStatic } from '@/lib/cdn'

export function PanelBrand() {
    return (
        <>
            <Image
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute top-[50px] left-[15px] z-[5] h-auto w-[168px] md:top-[57px] md:left-[250px]"
                height={56}
                src={cdnStatic('assets/images/logo-transparent.webp')}
                width={168}
            />
            <Image
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-[65%] z-[5] h-auto w-[106px] md:left-[500px]"
                height={119}
                src={cdnStatic('assets/images/logo-seperaator.webp')}
                width={106}
            />
        </>
    )
}

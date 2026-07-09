import Image from 'next/image'
import { getReferenceLogos } from '@/lib/references'

export function ReferenceMarquee() {
    const logos = getReferenceLogos().slice(0, 28)
    const row = [...logos, ...logos]

    return (
        <div className="relative flex overflow-hidden border-y border-ink-900/10 bg-white py-8 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
            <div className="flex shrink-0 animate-marquee items-center gap-12 pr-12">
                {row.map((logo, i) => (
                    <div key={`${logo.name}-${i}`} className="relative h-10 w-28 shrink-0">
                        <Image
                            src={logo.src}
                            alt={logo.name}
                            fill
                            sizes="112px"
                            className="object-contain opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0"
                        />
                    </div>
                ))}
            </div>
        </div>
    )
}

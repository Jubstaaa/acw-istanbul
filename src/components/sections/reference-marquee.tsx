import { content } from '@/lib/content'

export function ReferenceMarquee() {
    const refs = content.references.filter(Boolean)
    const row = [...refs, ...refs]

    return (
        <div className="border-ink-900/10 bg-paper relative flex overflow-hidden border-y [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] py-6">
            <div className="animate-marquee flex shrink-0 items-center gap-12 pr-12">
                {row.map((name, i) => (
                    <span
                        key={`${name}-${i}`}
                        className="font-display text-ink-400 text-xl font-semibold whitespace-nowrap"
                    >
                        {name}
                    </span>
                ))}
            </div>
        </div>
    )
}

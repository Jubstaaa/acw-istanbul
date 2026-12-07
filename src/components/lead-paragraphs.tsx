type LeadLine = number | number[]

interface LeadParagraphsProps {
    className?: string
    leadClassName?: string
    leadLine?: ((lines: string[], index: number) => LeadLine) | LeadLine
    paragraphs: string[]
}

export function LeadParagraphs({
    className,
    leadClassName = 'block font-bold text-brand',
    leadLine = 0,
    paragraphs,
}: LeadParagraphsProps) {
    return (
        <div className={className}>
            {paragraphs.map((paragraph, i) => {
                const lines = paragraph.split('\n')
                const resolved =
                    typeof leadLine === 'function'
                        ? leadLine(lines, i)
                        : leadLine
                const leadSet = new Set(
                    Array.isArray(resolved) ? resolved : [resolved]
                )
                if (lines.length <= 1 && !leadSet.has(0)) {
                    return <p key={i}>{paragraph}</p>
                }
                return (
                    <p key={i}>
                        {lines.map((line, j) =>
                            leadSet.has(j) ? (
                                <strong className={leadClassName} key={j}>
                                    {line}
                                </strong>
                            ) : (
                                <span className="block" key={j}>
                                    {line}
                                </span>
                            )
                        )}
                    </p>
                )
            })}
        </div>
    )
}

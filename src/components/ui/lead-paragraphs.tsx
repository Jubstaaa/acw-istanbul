type LeadLine = number | number[]

interface LeadParagraphsProps {
    className?: string
    leadClassName?: string
    leadLine?: LeadLine | ((lines: string[], index: number) => LeadLine)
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
                                <strong key={j} className={leadClassName}>
                                    {line}
                                </strong>
                            ) : (
                                <span key={j} className="block">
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

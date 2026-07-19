type LeadLine = number | number[]

interface LeadParagraphsProps {
    paragraphs: string[]
    className?: string
    leadClassName?: string
    leadLine?: LeadLine | ((lines: string[], index: number) => LeadLine)
}

// Renders paragraphs split on '\n', bolding the designated "lead" line(s) per
// paragraph in the brand yellow (matching the legacy site's <strong
// style="color:#ffe900"> lines). `leadLine` is the line index (or indices) to
// bold — almost always just the first line (0, the default), except
// referanslar's third intro paragraph where the legacy markup bolds the
// second line instead, and neler-yapiyoruz's copy where some paragraphs bold
// two separate lines.
export function LeadParagraphs({
    paragraphs,
    className,
    leadClassName = 'block font-bold text-brand',
    leadLine = 0,
}: LeadParagraphsProps) {
    return (
        <div className={className}>
            {paragraphs.map((paragraph, i) => {
                const lines = paragraph.split('\n')
                const resolved = typeof leadLine === 'function' ? leadLine(lines, i) : leadLine
                const leadSet = new Set(Array.isArray(resolved) ? resolved : [resolved])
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
                            ),
                        )}
                    </p>
                )
            })}
        </div>
    )
}

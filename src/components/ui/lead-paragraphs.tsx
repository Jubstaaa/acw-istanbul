interface LeadParagraphsProps {
    paragraphs: string[]
    className?: string
    leadClassName?: string
    leadLine?: number | ((lines: string[], index: number) => number)
}

// Renders paragraphs split on '\n', bolding one designated "lead" line per
// paragraph in the brand yellow (matching the legacy site's <strong
// style="color:#feec00"> lines). `leadLine` is the line index to bold —
// almost always the first line (0, the default), except referanslar's third
// intro paragraph where the legacy markup bolds the second line instead.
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
                if (lines.length <= 1) {
                    return <p key={i}>{paragraph}</p>
                }
                const lead = typeof leadLine === 'function' ? leadLine(lines, i) : leadLine
                return (
                    <p key={i}>
                        {lines.map((line, j) =>
                            j === lead ? (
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

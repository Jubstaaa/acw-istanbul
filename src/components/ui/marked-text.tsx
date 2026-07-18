// Renders `**yellow bold**` markers (used in migrated legacy copy where the
// old site had inline <strong> in brand yellow) as styled strongs.
export function MarkedText({ text }: { text: string }) {
    const parts = text.split(/\*\*(.+?)\*\*/g)
    if (parts.length === 1) return <>{text}</>
    return (
        <>
            {parts.map((part, i) =>
                i % 2 ? (
                    <strong key={i} className="text-brand font-bold">
                        {part}
                    </strong>
                ) : (
                    part
                )
            )}
        </>
    )
}

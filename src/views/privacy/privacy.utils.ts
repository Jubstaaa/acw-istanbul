export interface PolicyBlock {
    lines: string[]
    type: 'heading' | 'list' | 'paragraph'
}

export function parsePolicy(text: string): PolicyBlock[] {
    const blocks = text
        .split(/\n{2,}/)
        .map(b => b.trim())
        .filter(Boolean)
    const result: PolicyBlock[] = []
    for (const block of blocks) {
        if (block.startsWith('•')) {
            const item = block.replace(/^•\s*/, '')
            const last = result[result.length - 1]
            if (last?.type === 'list') {
                last.lines.push(item)
            } else {
                result.push({ lines: [item], type: 'list' })
            }
            continue
        }
        const isHeading =
            !block.includes('\n') &&
            !/[.!:]$/.test(block) &&
            block.split(' ').length <= 10
        result.push({
            lines: [block],
            type: isHeading ? 'heading' : 'paragraph',
        })
    }
    return result
}

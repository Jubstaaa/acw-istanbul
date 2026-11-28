export function rotate<T>(items: readonly T[], start: number): T[] {
    if (items.length === 0) return []
    const offset = ((start % items.length) + items.length) % items.length
    return [...items.slice(offset), ...items.slice(0, offset)]
}

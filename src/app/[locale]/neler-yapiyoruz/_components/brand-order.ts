import { FEATURED_BRANDS } from './featured-brands'

export interface BrandLogo {
    href?: string | undefined
    name: string
    src?: string | undefined
}

const normalise = (name: string) => name.toLowerCase().trim()

export function brandLogos(references: readonly BrandLogo[]): BrandLogo[] {
    if (references.length === 0) {
        return FEATURED_BRANDS.map(({ logo, name }) => ({ name, src: logo }))
    }
    return orderBrands(
        references,
        FEATURED_BRANDS.map(b => b.name)
    )
}

export function orderBrands<T extends { name: string }>(
    references: readonly T[],
    preferredNames: readonly string[]
): T[] {
    const remaining = [...references]
    const ordered: T[] = []
    for (const name of preferredNames) {
        const index = remaining.findIndex(
            r => normalise(r.name) === normalise(name)
        )
        if (index !== -1) ordered.push(...remaining.splice(index, 1))
    }
    return [...ordered, ...remaining]
}

import { FEATURED_BRANDS } from './featured-brands'

export interface BrandLogo {
    href?: string | undefined
    name: string
    src?: string | undefined
}

const normalise = (name: string) => name.toLowerCase().trim()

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

// The band leads with the featured brands even though the CMS sorts references
// by `order`: sorting by `order` alone would move Sunny to the front on
// production. Drop the override once the owner has set the `order` values
// listed in the F15b decision of the acw-istanbul gate report. With no
// references at all (a fresh database) the featured brands stand in.
export function brandLogos(references: readonly BrandLogo[]): BrandLogo[] {
    if (references.length === 0) {
        return FEATURED_BRANDS.map(({ logo, name }) => ({ name, src: logo }))
    }
    return orderBrands(
        references,
        FEATURED_BRANDS.map(b => b.name)
    )
}

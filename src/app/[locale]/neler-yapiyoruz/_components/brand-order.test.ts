import { describe, expect, test } from 'bun:test'

import { brandLogos, orderBrands } from './brand-order'
import { FEATURED_BRANDS } from './featured-brands'

const ref = (name: string) => ({ name, src: `/${name}.webp` })

describe('orderBrands', () => {
    test('puts the preferred names first, in the preferred order', () => {
        const refs = [ref('Sunny'), ref('Escarelle'), ref('Prodor Plus')]

        expect(
            orderBrands(refs, ['Prodor Plus', 'Escarelle']).map(r => r.name)
        ).toEqual(['Prodor Plus', 'Escarelle', 'Sunny'])
    })

    test('keeps the CMS order for every other brand', () => {
        const refs = [ref('B'), ref('Escarelle'), ref('A'), ref('C')]

        expect(orderBrands(refs, ['Escarelle']).map(r => r.name)).toEqual([
            'Escarelle',
            'B',
            'A',
            'C',
        ])
    })

    test('matches names ignoring case and surrounding spaces', () => {
        const refs = [ref('Sunny'), ref('  rota CONCEPT ')]

        expect(orderBrands(refs, ['Rota Concept'])[0]?.name).toBe(
            '  rota CONCEPT '
        )
    })

    test('skips preferred names the CMS does not have', () => {
        const refs = [ref('Sunny'), ref('Hacıbaba Pastaneleri')]

        expect(orderBrands(refs, ['Hacıbaba']).map(r => r.name)).toEqual([
            'Sunny',
            'Hacıbaba Pastaneleri',
        ])
    })
})

describe('brandLogos', () => {
    test('falls back to the featured brands when the CMS has none', () => {
        expect(brandLogos([])).toEqual(
            FEATURED_BRANDS.map(({ logo, name }) => ({ name, src: logo }))
        )
    })

    test('reproduces the live order of the production references', () => {
        const live = [
            'Sunny',
            'Kasar Dual',
            'Titiz',
            'Forma Makina',
            'Apresan',
            'Escarelle',
            'Hacıbaba Pastaneleri',
            'Prodor Plus',
            'Rota Concept',
            'Liven Concept',
            'Sampi10 Tekstil',
        ].map(ref)

        expect(brandLogos(live).map(r => r.name)).toEqual([
            'Sampi10 Tekstil',
            'Prodor Plus',
            'Escarelle',
            'Rota Concept',
            'Liven Concept',
            'Forma Makina',
            'Sunny',
            'Kasar Dual',
            'Titiz',
            'Apresan',
            'Hacıbaba Pastaneleri',
        ])
    })
})

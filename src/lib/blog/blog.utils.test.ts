import { describe, expect, test } from 'bun:test'

import type { MediaDoc } from './blog.types'
import { mediaPath, slugifyTag } from './blog.utils'

const media = (url: string) => ({ url }) as unknown as MediaDoc

describe('mediaPath', () => {
    test('keeps an absolute CDN URL intact', () => {
        const url = 'https://acw.fra1.cdn.digitaloceanspaces.com/media/x.webp'
        expect(mediaPath(media(url))).toBe(url)
    })

    test('strips the host from a Payload file route', () => {
        expect(
            mediaPath(media('http://localhost:3000/api/media/file/x.webp?v=1'))
        ).toBe('/api/media/file/x.webp?v=1')
    })

    test('returns null without a cover', () => {
        expect(mediaPath(null)).toBeNull()
        expect(mediaPath('id-only')).toBeNull()
    })
})

// Pins the URLs already indexed under /blog/etiket/*.
describe('slugifyTag', () => {
    test.each([
        ['Sosyal Medya', 'sosyal-medya'],
        ['Dijital Pazarlama İpuçları', 'dijital-pazarlama-ipuclari'],
        ['Şirket Görünürlüğü', 'sirket-gorunurlugu'],
        ['  SEO & Google Ads  ', 'seo-google-ads'],
    ])('%p -> %p', (name, slug) => {
        expect(slugifyTag(name)).toBe(slug)
    })
})

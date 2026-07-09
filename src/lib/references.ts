import fs from 'node:fs'
import path from 'node:path'

const DIR = path.join(process.cwd(), 'public/media/references')

export interface RefLogo {
    name: string
    src: string
}

function cleanName(file: string): string {
    const base = file.replace(/\.[^.]+$/, '')
    const n = base
        .replace(/^\d+[_-]?/, '')
        .replace(/\d+$/, '')
        .replace(/[_-]+/g, ' ')
        .trim()
    return n
        .split(' ')
        .filter(Boolean)
        .map((w) => w.charAt(0).toLocaleUpperCase('tr') + w.slice(1))
        .join(' ')
}

let cache: RefLogo[] | null = null

export function getReferenceLogos(): RefLogo[] {
    if (cache) return cache
    const files = fs.readdirSync(DIR).filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
    const seen = new Set<string>()
    const logos: RefLogo[] = []
    for (const file of files.sort((a, b) => {
        const na = parseInt(a, 10) || 999
        const nb = parseInt(b, 10) || 999
        return na - nb
    })) {
        const name = cleanName(file)
        const key = name.toLocaleLowerCase('tr')
        if (!name || seen.has(key)) continue
        seen.add(key)
        logos.push({ name, src: `/media/references/${file}` })
    }
    cache = logos
    return logos
}

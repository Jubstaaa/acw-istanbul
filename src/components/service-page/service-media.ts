const MEDIA = 'https://fra1.digitaloceanspaces.com/acw/media'

export function iconUrl(section: number, index: number) {
    return media(`section${section}-icon-${index}.png`)
}

export function media(file: string) {
    return `${MEDIA}/${file}`
}

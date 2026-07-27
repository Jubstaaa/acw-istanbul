// Legacy WordPress slugs kept a literal "%" — a title like "markaların %80'i"
// became ...markalarin-%80i..., and inbound links still point there. A URL
// parser reads that as an escape for byte 0x80, which is not valid UTF-8, so
// Next throws a URIError while decoding the route param. That happens in the
// routing layer before any page renders, so neither error.tsx nor not-found.tsx
// sees it and the visitor gets a bare "Internal Server Error" — search engines
// are told these legacy links are server faults.
//
// The Payload migration's slugify dropped the "%", so the article those links
// meant exists under the same slug minus that character.

export function decodes(value: string) {
    try {
        decodeURIComponent(value)
        return true
    } catch {
        return false
    }
}

export function repairEscapes(pathname: string) {
    // Consecutive escapes are decoded as one run: a multi-byte character like
    // %C3%A7 is only valid together, so testing each escape on its own would
    // reject half of the Turkish slugs on the site.
    return pathname.replace(/(?:%[0-9A-Fa-f]{2})+/g, run => {
        try {
            decodeURIComponent(run)
            return run
        } catch {
            return run.replaceAll('%', '')
        }
    })
}

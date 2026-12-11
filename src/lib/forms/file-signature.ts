import { fileTypeFromBuffer } from 'file-type'

// The magic-byte type each accepted extension must have. The browser-declared
// MIME type is client input, so the server checks the bytes themselves; legacy
// .doc files are OLE compound files, which file-type reports as `cfb`.
const SIGNATURES: Record<string, string[]> = {
    '.doc': ['cfb'],
    '.docx': ['docx'],
    '.odt': ['odt'],
    '.pdf': ['pdf'],
    '.zip': ['zip'],
}

export async function hasMatchingSignature(
    fileName: string,
    bytes: Uint8Array
): Promise<boolean> {
    const expected = Object.entries(SIGNATURES).find(([extension]) =>
        fileName.toLowerCase().endsWith(extension)
    )?.[1]
    if (!expected) return false
    const detected = await fileTypeFromBuffer(bytes)
    return detected !== undefined && expected.includes(detected.ext)
}

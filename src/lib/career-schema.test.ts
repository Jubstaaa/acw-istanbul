import { describe, expect, test } from 'bun:test'

import {
    CV_TYPES,
    isAcceptedFile,
    PORTFOLIO_TYPES,
    safeFileName,
} from './career-schema'

const file = (name: string, type: string) => new File(['x'], name, { type })

describe('isAcceptedFile', () => {
    test.each([
        ['a PDF CV', 'cv.pdf', 'application/pdf', true],
        ['an upper-case extension', 'CV.PDF', 'application/pdf', true],
        ['an empty type some clients send', 'cv.docx', '', true],
        ['an extension outside the list', 'cv.exe', 'application/pdf', false],
        [
            'a MIME type contradicting the extension',
            'cv.pdf',
            'text/html',
            false,
        ],
        ['a double extension ending in .exe', 'cv.pdf.exe', '', false],
        ['no extension at all', 'cv', 'application/pdf', false],
    ])('CV: %s', (_case, name, type, accepted) => {
        expect(isAcceptedFile(file(name, type), CV_TYPES)).toBe(accepted)
    })

    test('accepts a zip portfolio sent as a generic binary', () => {
        expect(
            isAcceptedFile(
                file('work.zip', 'application/octet-stream'),
                PORTFOLIO_TYPES
            )
        ).toBe(true)
    })

    test('does not accept a generic binary for a PDF', () => {
        expect(
            isAcceptedFile(
                file('work.pdf', 'application/octet-stream'),
                PORTFOLIO_TYPES
            )
        ).toBe(false)
    })
})

describe('safeFileName', () => {
    test.each([
        ['strips a POSIX path', '../../etc/passwd', 'passwd'],
        ['strips a Windows path', 'C:\\Users\\ada\\cv.pdf', 'cv.pdf'],
        ['drops control characters', 'a\u0000b\u001f.pdf', 'ab.pdf'],
        ['drops DEL', 'a\u007fb.pdf', 'ab.pdf'],
        ['drops characters mail clients reject', 'a<b>:"|?*.pdf', 'ab.pdf'],
        ['trims whitespace', '  cv.pdf  ', 'cv.pdf'],
        ['keeps Turkish letters', 'Özgeçmiş Ayşe.pdf', 'Özgeçmiş Ayşe.pdf'],
        ['falls back on an empty name', '', 'cv'],
        ['falls back when nothing survives', '<>?', 'cv'],
        ['falls back on a trailing separator', 'dir/', 'cv'],
    ])('%s', (_case, name, expected) => {
        expect(safeFileName(name, 'cv')).toBe(expected)
    })

    test('caps a long name at 120 characters and keeps its extension', () => {
        const name = safeFileName(`${'x'.repeat(300)}.pdf`, 'cv')
        expect(name.length).toBe(120)
        expect(name.endsWith('.pdf')).toBe(true)
    })
})

test('safeFileName caps a long name without an extension at 120 characters', () => {
    expect(safeFileName('y'.repeat(300), 'cv')).toBe('y'.repeat(120))
})

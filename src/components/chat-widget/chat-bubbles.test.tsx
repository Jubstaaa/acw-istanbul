import { describe, expect, mock, test } from 'bun:test'
import { renderToStaticMarkup } from 'react-dom/server'

import { buildChatLinkPolicy } from '@/lib/chat/chat-links'

void mock.module('@/i18n/navigation', () => ({
    Link: ({ children, href }: { children: React.ReactNode; href: string }) => (
        <a data-internal href={href}>
            {children}
        </a>
    ),
}))

const { Bubble, Dot, MarkdownMessage } = await import('./chat-bubbles')

const policy = buildChatLinkPolicy(
    ['https://www.instagram.com/acw'],
    'info@acw.test'
)

describe('Bubble', () => {
    test('aligns the visitor right and the assistant left', () => {
        expect(
            renderToStaticMarkup(<Bubble speaker="user">hi</Bubble>)
        ).toContain('justify-end')
        expect(
            renderToStaticMarkup(<Bubble speaker="assistant">hi</Bubble>)
        ).toContain('justify-start')
    })
})

describe('Dot', () => {
    test('delays the bounce animation', () => {
        expect(renderToStaticMarkup(<Dot d={0.3} />)).toContain(
            'animation-delay:0.3s'
        )
    })
})

describe('MarkdownMessage', () => {
    const render = (text: string) =>
        renderToStaticMarkup(<MarkdownMessage policy={policy} text={text} />)

    test('renders allowed internal paths with the localized Link', () => {
        expect(render('[blog](/blog)')).toContain(
            '<a data-internal="true" href="/blog">blog</a>'
        )
    })

    test('opens allowed external hosts in a new tab without opener', () => {
        const html = render('[ig](https://www.instagram.com/acw)')
        expect(html).toContain('target="_blank"')
        expect(html).toContain('rel="noopener noreferrer"')
    })

    test('drops the link but keeps the text for unsafe targets', () => {
        const html = render(
            '[evil](https://evil.example/x) and [js](javascript:alert(1))'
        )
        expect(html).not.toContain('<a')
        expect(html).toContain('evil')
    })

    test('renders emphasis and lists', () => {
        const html = render('**bold**\n\n- one\n- two')
        expect(html).toContain('<strong>bold</strong>')
        expect(html).toContain('<li>one</li>')
    })
})

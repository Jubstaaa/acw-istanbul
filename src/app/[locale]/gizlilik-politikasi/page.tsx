import type { Metadata } from 'next'

import { setRequestLocale } from 'next-intl/server'

import { PageHero } from '@/components/layout/page-hero'
import { SubpagePanel } from '@/components/layout/subpage-panel'
import type { Locale } from '@/i18n/routing'
import { content, pick } from '@/lib/content'
import { localizedAlternates } from '@/lib/seo'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    return {
        alternates: localizedAlternates(
            locale as Locale,
            '/gizlilik-politikasi'
        ),
        robots: { follow: true, index: false },
        title:
            pick(content.privacy.title, locale as Locale) ||
            'Gizlilik Politikası',
    }
}

// The source text is flattened plain text (heading, blank line, paragraph,
// blank line, heading, ...), not real HTML. Headings are short standalone
// lines that don't end in sentence punctuation; "• " lines are list items;
// everything else is a paragraph. Verified against every block in both TR
// and EN copies of `content.privacy.html`.
interface PolicyBlock {
    lines: string[]
    type: 'heading' | 'list' | 'paragraph'
}

function parsePolicy(text: string): PolicyBlock[] {
    const blocks = text
        .split(/\n{2,}/)
        .map(b => b.trim())
        .filter(Boolean)
    const result: PolicyBlock[] = []
    for (const block of blocks) {
        if (block.startsWith('•')) {
            const item = block.replace(/^•\s*/, '')
            const last = result[result.length - 1]
            if (last?.type === 'list') {
                last.lines.push(item)
            } else {
                result.push({ lines: [item], type: 'list' })
            }
            continue
        }
        const isHeading =
            !block.includes('\n') &&
            !/[.!:]$/.test(block) &&
            block.split(' ').length <= 10
        result.push({
            lines: [block],
            type: isHeading ? 'heading' : 'paragraph',
        })
    }
    return result
}

export default async function PrivacyPage({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale: raw } = await params
    const locale = raw as Locale
    setRequestLocale(locale)

    const title =
        pick(content.privacy.title, locale) ||
        (locale === 'tr' ? 'Gizlilik Politikası' : 'Privacy Policy')
    const blocks = parsePolicy(pick(content.privacy.html, locale))

    return (
        <>
            <PageHero title={title} />
            <SubpagePanel heading={title}>
                <div className="space-y-5 text-[15px] leading-[1.6] whitespace-pre-line text-white/85 md:text-base">
                    {blocks.map((block, i) => {
                        if (block.type === 'heading') {
                            return (
                                <h3
                                    key={i}
                                    className="text-brand text-lg font-bold md:text-xl">
                                    {block.lines[0]}
                                </h3>
                            )
                        }
                        if (block.type === 'list') {
                            return (
                                <ul
                                    key={i}
                                    className="list-disc space-y-2 pl-5">
                                    {block.lines.map((line, j) => (
                                        <li key={j}>{line}</li>
                                    ))}
                                </ul>
                            )
                        }
                        return <p key={i}>{block.lines[0]}</p>
                    })}
                </div>
            </SubpagePanel>
        </>
    )
}

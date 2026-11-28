import { getLocale, getTranslations } from 'next-intl/server'

import type { Locale } from '@/i18n/routing'

import { PageHero } from '@/components/page-hero/page-hero'
import { SubpagePanel } from '@/components/subpage-panel/subpage-panel'
import { content, pick } from '@/lib/content'

interface PolicyBlock {
    lines: string[]
    type: 'heading' | 'list' | 'paragraph'
}

export async function PrivacyView() {
    const locale = (await getLocale()) as Locale
    const t = await getTranslations('privacy')

    const title = pick(content.privacy.title, locale) || t('title')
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
                                    className="text-brand text-lg font-bold md:text-xl"
                                    key={i}>
                                    {block.lines[0]}
                                </h3>
                            )
                        }
                        if (block.type === 'list') {
                            return (
                                <ul
                                    className="list-disc space-y-2 pl-5"
                                    key={i}>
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

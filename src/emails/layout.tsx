import type { ReactNode } from 'react'

import {
    Body,
    Container,
    Head,
    Html,
    Preview,
    Section,
    Text,
} from '@react-email/components'

const BRAND = '#ffe900'
const INK = '#101417'

export function EmailLayout({
    children,
    preview,
}: {
    children: ReactNode
    preview: string
}) {
    return (
        <Html lang="tr">
            <Head />
            <Preview>{preview}</Preview>
            <Body
                style={{
                    backgroundColor: '#f4f4f5',
                    fontFamily: 'Arial, Helvetica, sans-serif',
                    margin: 0,
                    padding: '24px 0',
                }}>
                <Container style={{ margin: '0 auto', maxWidth: '560px' }}>
                    <Section
                        style={{
                            backgroundColor: INK,
                            borderRadius: '14px 14px 0 0',
                            padding: '22px 28px',
                        }}>
                        <Text
                            style={{
                                color: '#fff',
                                fontSize: '20px',
                                fontWeight: 'bold',
                                letterSpacing: '0.5px',
                                margin: 0,
                            }}>
                            ACW <span style={{ color: BRAND }}>İstanbul</span>
                        </Text>
                    </Section>
                    <Section
                        style={{
                            backgroundColor: '#ffffff',
                            padding: '30px 28px',
                        }}>
                        {children}
                    </Section>
                    <Section
                        style={{
                            backgroundColor: '#ffffff',
                            borderRadius: '0 0 14px 14px',
                            borderTop: '1px solid #eee',
                            padding: '18px 28px',
                        }}>
                        <Text
                            style={{
                                color: '#9ca3af',
                                fontSize: '12px',
                                margin: 0,
                                textAlign: 'center',
                            }}>
                            © {new Date().getFullYear()} ACW İstanbul Reklam
                            Ajansı
                        </Text>
                    </Section>
                </Container>
            </Body>
        </Html>
    )
}

export function Field({
    label,
    value,
}: {
    label: string
    value?: string | undefined
}) {
    if (!value) return null
    return (
        <Text
            style={{
                color: INK,
                fontSize: '14px',
                lineHeight: 1.5,
                margin: '0 0 10px',
            }}>
            <span style={{ color: '#6b7280', fontWeight: 'bold' }}>
                {label}:{' '}
            </span>
            {value}
        </Text>
    )
}

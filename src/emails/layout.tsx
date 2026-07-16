import { Body, Container, Head, Html, Preview, Section, Text } from '@react-email/components'
import type { ReactNode } from 'react'

const BRAND = '#feec00'
const INK = '#101417'

export function EmailLayout({ preview, children }: { preview: string; children: ReactNode }) {
    return (
        <Html lang="tr">
            <Head />
            <Preview>{preview}</Preview>
            <Body
                style={{
                    backgroundColor: '#f4f4f5',
                    margin: 0,
                    padding: '24px 0',
                    fontFamily: 'Arial, Helvetica, sans-serif',
                }}
            >
                <Container style={{ maxWidth: '560px', margin: '0 auto' }}>
                    <Section style={{ backgroundColor: INK, borderRadius: '14px 14px 0 0', padding: '22px 28px' }}>
                        <Text style={{ margin: 0, color: '#fff', fontSize: '20px', fontWeight: 'bold', letterSpacing: '0.5px' }}>
                            ACW <span style={{ color: BRAND }}>İstanbul</span>
                        </Text>
                    </Section>
                    <Section style={{ backgroundColor: '#ffffff', padding: '30px 28px' }}>{children}</Section>
                    <Section style={{ backgroundColor: '#ffffff', borderRadius: '0 0 14px 14px', borderTop: '1px solid #eee', padding: '18px 28px' }}>
                        <Text style={{ margin: 0, color: '#9ca3af', fontSize: '12px', textAlign: 'center' }}>
                            © {new Date().getFullYear()} ACW İstanbul Reklam Ajansı
                        </Text>
                    </Section>
                </Container>
            </Body>
        </Html>
    )
}

export function Field({ label, value }: { label: string; value?: string }) {
    if (!value) return null
    return (
        <Text style={{ margin: '0 0 10px', fontSize: '14px', color: INK, lineHeight: 1.5 }}>
            <span style={{ color: '#6b7280', fontWeight: 'bold' }}>{label}: </span>
            {value}
        </Text>
    )
}

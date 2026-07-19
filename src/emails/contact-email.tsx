import { Heading, Hr, Text } from '@react-email/components'

import { EmailLayout, Field } from './layout'

export interface ContactEmailProps {
    budget?: string
    email: string
    message: string
    name: string
    phone?: string
    preference?: 'phone' | 'email'
    service?: string
}

const preferenceLabel: Record<'phone' | 'email', string> = {
    email: 'E-Posta ile ulaşılmak istiyor',
    phone: 'Telefon ile aranmak istiyor',
}

export function ContactEmail(props: ContactEmailProps) {
    return (
        <EmailLayout preview={`Yeni iletişim talebi: ${props.name}`}>
            <Heading
                style={{
                    color: '#101417',
                    fontSize: '18px',
                    margin: '0 0 18px',
                }}>
                Yeni İletişim Talebi
            </Heading>
            <Field label="Ad Soyad" value={props.name} />
            <Field label="E-posta" value={props.email} />
            <Field label="Telefon" value={props.phone} />
            <Field label="Hizmet" value={props.service} />
            <Field label="Bütçe" value={props.budget} />
            <Field
                label="Tercih"
                value={props.preference && preferenceLabel[props.preference]}
            />
            <Hr style={{ borderColor: '#eee', margin: '18px 0' }} />
            <Text
                style={{
                    color: '#101417',
                    fontSize: '14px',
                    lineHeight: 1.6,
                    margin: 0,
                    whiteSpace: 'pre-line',
                }}>
                {props.message}
            </Text>
        </EmailLayout>
    )
}

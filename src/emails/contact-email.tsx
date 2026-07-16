import { Heading, Hr, Text } from '@react-email/components'
import { EmailLayout, Field } from './layout'

export interface ContactEmailProps {
    name: string
    email: string
    phone?: string
    service?: string
    budget?: string
    message: string
}

export function ContactEmail(props: ContactEmailProps) {
    return (
        <EmailLayout preview={`Yeni iletişim talebi: ${props.name}`}>
            <Heading style={{ margin: '0 0 18px', fontSize: '18px', color: '#101417' }}>
                Yeni İletişim Talebi
            </Heading>
            <Field label="Ad Soyad" value={props.name} />
            <Field label="E-posta" value={props.email} />
            <Field label="Telefon" value={props.phone} />
            <Field label="Hizmet" value={props.service} />
            <Field label="Bütçe" value={props.budget} />
            <Hr style={{ borderColor: '#eee', margin: '18px 0' }} />
            <Text style={{ margin: 0, fontSize: '14px', color: '#101417', lineHeight: 1.6, whiteSpace: 'pre-line' }}>
                {props.message}
            </Text>
        </EmailLayout>
    )
}

import { Heading, Text } from '@react-email/components'

import { EmailLayout, Field } from './layout'

export interface CareerEmailProps {
    email: string
    hasCv?: boolean
    name: string
    phone?: string
    position?: string
}

export function CareerEmail(props: CareerEmailProps) {
    return (
        <EmailLayout preview={`Yeni iş başvurusu: ${props.name}`}>
            <Heading
                style={{
                    color: '#101417',
                    fontSize: '18px',
                    margin: '0 0 18px',
                }}>
                Yeni İş Başvurusu
            </Heading>
            <Field label="Ad Soyad" value={props.name} />
            <Field label="E-posta" value={props.email} />
            <Field label="Telefon" value={props.phone} />
            <Field label="Pozisyon" value={props.position} />
            <Text
                style={{
                    color: '#6b7280',
                    fontSize: '13px',
                    margin: '14px 0 0',
                }}>
                {props.hasCv
                    ? 'CV bu e-postaya ek olarak eklenmiştir.'
                    : 'CV eklenmedi.'}
            </Text>
        </EmailLayout>
    )
}

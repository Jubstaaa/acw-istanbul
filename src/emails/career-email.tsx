import { Heading, Text } from '@react-email/components'
import { EmailLayout, Field } from './layout'

export interface CareerEmailProps {
    name: string
    email: string
    phone?: string
    position?: string
    hasCv?: boolean
}

export function CareerEmail(props: CareerEmailProps) {
    return (
        <EmailLayout preview={`Yeni iş başvurusu: ${props.name}`}>
            <Heading style={{ margin: '0 0 18px', fontSize: '18px', color: '#101417' }}>
                Yeni İş Başvurusu
            </Heading>
            <Field label="Ad Soyad" value={props.name} />
            <Field label="E-posta" value={props.email} />
            <Field label="Telefon" value={props.phone} />
            <Field label="Pozisyon" value={props.position} />
            <Text style={{ margin: '14px 0 0', fontSize: '13px', color: '#6b7280' }}>
                {props.hasCv ? 'CV bu e-postaya ek olarak eklenmiştir.' : 'CV eklenmedi.'}
            </Text>
        </EmailLayout>
    )
}

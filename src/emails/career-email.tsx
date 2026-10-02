import { Heading, Text } from '@react-email/components'

import { EmailLayout, Field } from './layout'

export interface CareerEmailProps {
    city?: string
    email: string
    hasCv?: boolean
    hasPortfolioFile?: boolean
    name: string
    note?: string
    phone?: string
    portfolioLink?: string
    position?: string
    salary?: string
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
            <Field label="Şehir" value={props.city} />
            <Field label="Maaş Beklentisi" value={props.salary} />
            <Field label="Portfolyo Linki" value={props.portfolioLink} />
            <Field label="Not" value={props.note} />
            <Text
                style={{
                    color: '#6b7280',
                    fontSize: '13px',
                    margin: '14px 0 0',
                }}>
                {props.hasCv
                    ? 'CV bu e-postaya ek olarak eklenmiştir.'
                    : 'CV eklenmedi.'}
                {props.hasPortfolioFile &&
                    ' Portfolyo dosyası da ek olarak eklenmiştir.'}
            </Text>
        </EmailLayout>
    )
}

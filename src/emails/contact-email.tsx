import { Heading } from '@react-email/components'

import { EmailLayout, Field } from './layout'

export interface ContactEmailProps {
    businessModel: string
    company: string
    email: string
    goal: string
    name: string
    phone: string
    sector: string
}

export function ContactEmail(props: ContactEmailProps) {
    return (
        <EmailLayout
            preview={`Yeni ön görüşme talebi: ${props.name} — ${props.company}`}>
            <Heading
                style={{
                    color: '#101417',
                    fontSize: '18px',
                    margin: '0 0 18px',
                }}>
                Yeni Ücretsiz Ön Görüşme Talebi
            </Heading>
            <Field label="Ad Soyad" value={props.name} />
            <Field label="Firma Adı" value={props.company} />
            <Field label="Telefon / WhatsApp" value={props.phone} />
            <Field label="E-posta" value={props.email} />
            <Field label="Sektör" value={props.sector} />
            <Field label="İş Modeli" value={props.businessModel} />
            <Field label="Öncelikli Hedef" value={props.goal} />
        </EmailLayout>
    )
}

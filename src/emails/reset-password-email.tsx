import { Button, Heading, Text } from '@react-email/components'
import { EmailLayout } from './layout'

export function ResetPasswordEmail({ url }: { url: string }) {
    return (
        <EmailLayout preview="ACW İstanbul yönetim paneli parola sıfırlama">
            <Heading style={{ margin: '0 0 14px', fontSize: '18px', color: '#101417' }}>
                Parolanızı Sıfırlayın
            </Heading>
            <Text style={{ margin: '0 0 22px', fontSize: '14px', color: '#101417', lineHeight: 1.6 }}>
                Yönetim paneli parolanızı sıfırlamak için aşağıdaki butona tıklayın. Bu isteği siz
                yapmadıysanız bu e-postayı yok sayabilirsiniz.
            </Text>
            <Button
                href={url}
                style={{
                    backgroundColor: '#feec00',
                    color: '#101417',
                    fontSize: '15px',
                    fontWeight: 'bold',
                    padding: '12px 28px',
                    borderRadius: '8px',
                    textDecoration: 'none',
                }}
            >
                Parolayı Sıfırla
            </Button>
            <Text style={{ margin: '22px 0 0', fontSize: '12px', color: '#9ca3af', wordBreak: 'break-all' }}>
                {url}
            </Text>
        </EmailLayout>
    )
}

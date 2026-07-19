import { Button, Heading, Text } from '@react-email/components'

import { EmailLayout } from './layout'

export function ResetPasswordEmail({ url }: { url: string }) {
    return (
        <EmailLayout preview="ACW İstanbul yönetim paneli parola sıfırlama">
            <Heading
                style={{
                    color: '#101417',
                    fontSize: '18px',
                    margin: '0 0 14px',
                }}>
                Parolanızı Sıfırlayın
            </Heading>
            <Text
                style={{
                    color: '#101417',
                    fontSize: '14px',
                    lineHeight: 1.6,
                    margin: '0 0 22px',
                }}>
                Yönetim paneli parolanızı sıfırlamak için aşağıdaki butona
                tıklayın. Bu isteği siz yapmadıysanız bu e-postayı yok
                sayabilirsiniz.
            </Text>
            <Button
                href={url}
                style={{
                    backgroundColor: '#ffe900',
                    borderRadius: '8px',
                    color: '#101417',
                    fontSize: '15px',
                    fontWeight: 'bold',
                    padding: '12px 28px',
                    textDecoration: 'none',
                }}>
                Parolayı Sıfırla
            </Button>
            <Text
                style={{
                    color: '#9ca3af',
                    fontSize: '12px',
                    margin: '22px 0 0',
                    wordBreak: 'break-all',
                }}>
                {url}
            </Text>
        </EmailLayout>
    )
}

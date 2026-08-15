import { createHash } from 'node:crypto'

const META_API_VERSION = 'v25.0'

type MetaUserData = {
    client_ip_address?: string
    client_user_agent?: string
    em?: string[]
    fbc?: string
    fbp?: string
    ph?: string[]
}

type SendMetaEventOptions = {
    customData?: Record<string, unknown>
    eventId: string
    eventName: string
    eventSourceUrl: string
    testEventCode?: string
    userData?: MetaUserData
}

function sha256(value: string) {
    return createHash('sha256').update(value).digest('hex')
}

export function hashEmail(email: string) {
    return sha256(email.trim().toLowerCase())
}

export function hashPhone(phone: string) {
    let digits = phone.replace(/\D/g, '')

    if (digits.startsWith('0')) {
        digits = '90' + digits.slice(1)
    } else if (!digits.startsWith('90') && digits.length === 10) {
        digits = '90' + digits
    }

    return sha256(digits)
}

export async function sendMetaEvent({
    customData,
    eventId,
    eventName,
    eventSourceUrl,
    testEventCode,
    userData = {},
}: SendMetaEventOptions) {
    // Read inside the call, not at module scope: the container gets its env from
    // /opt/acw/.env at runtime, while this module can be imported during build.
    const pixelId = process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID
    const accessToken = process.env.META_ACCESS_TOKEN

    if (!pixelId || !accessToken) {
        console.error('[Meta CAPI] Pixel ID veya Access Token eksik.')
        return false
    }

    const payload: {
        data: Array<Record<string, unknown>>
        test_event_code?: string
    } = {
        data: [
            {
                action_source: 'website',
                event_id: eventId,
                event_name: eventName,
                event_source_url: eventSourceUrl,
                event_time: Math.floor(Date.now() / 1000),
                user_data: userData,
                ...(customData ? { custom_data: customData } : {}),
            },
        ],
    }

    const resolvedTestEventCode = testEventCode

    if (resolvedTestEventCode) {
        payload.test_event_code = resolvedTestEventCode
    }

    try {
        const response = await fetch(
            `https://graph.facebook.com/${META_API_VERSION}/${pixelId}/events?access_token=${encodeURIComponent(
                accessToken
            )}`,
            {
                body: JSON.stringify(payload),
                cache: 'no-store',
                headers: {
                    'Content-Type': 'application/json',
                },
                method: 'POST',
            }
        )

        const responseText = await response.text()

        let result: unknown

        try {
            result = JSON.parse(responseText)
        } catch {
            result = responseText
        }

        if (!response.ok) {
            console.error('[Meta CAPI] API HATASI:', response.status, result)

            return false
        }

        console.log(
            '[Meta CAPI] Event başarıyla gönderildi:',
            eventName,
            result
        )

        return true
    } catch (error) {
        console.error('[Meta CAPI] İstek başarısız:', error)

        return false
    }
}

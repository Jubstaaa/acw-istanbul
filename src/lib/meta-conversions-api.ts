import { createHash } from 'node:crypto'

const META_PIXEL_ID = '419110207626437'
const META_ACCESS_TOKEN =
    process.env.META_ACCESS_TOKEN ?? ''
const META_API_VERSION = 'v20.0' // Güncel ve kararlı API sürümü
const META_TEST_EVENT_CODE = ''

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
    // Sadece rakamları al
    let digits = phone.replace(/\D/g, '')
    // Türkiye numaraları için başında 0 varsa kaldır ve 90 ekle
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
    if (!META_PIXEL_ID || !META_ACCESS_TOKEN) {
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

    const resolvedTestEventCode = testEventCode || META_TEST_EVENT_CODE

    if (resolvedTestEventCode) {
        payload.test_event_code = resolvedTestEventCode
    }

    try {
        const response = await fetch(
            `https://graph.facebook.com/${META_API_VERSION}/${META_PIXEL_ID}/events?access_token=${encodeURIComponent(META_ACCESS_TOKEN)}`,
            {
                body: JSON.stringify(payload),
                cache: 'no-store',
                headers: {
                    'Content-Type': 'application/json',
                },
                method: 'POST',
            }
        )

        const result = await response.json()

        if (!response.ok) {
            console.error('[Meta CAPI] API hatası:', result)
            return false
        }

        console.log(
            '[Meta CAPI] Etkinlik başarıyla gönderildi:',
            eventName,
            result
        )
        return true
    } catch (error) {
        console.error('[Meta CAPI] İstek başarısız:', error)
        return false
    }
}

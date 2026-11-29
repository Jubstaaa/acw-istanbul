import { cdnStatic } from '@/lib/cdn'
export function AdminIcon() {
    return (
        // eslint-disable-next-line @next/next/no-img-element -- Payload admin chrome renders outside the Next image pipeline
        <img
            alt="ACW İstanbul"
            src={cdnStatic('assets/images/cropped-logo-transparent-1.webp')}
            style={{ height: 26, width: 'auto' }}
        />
    )
}

export function AdminLogo() {
    return (
        // eslint-disable-next-line @next/next/no-img-element -- Payload admin chrome renders outside the Next image pipeline
        <img
            alt="ACW İstanbul"
            src={cdnStatic('assets/images/logo-transparent.webp')}
            style={{ height: 44, width: 'auto' }}
        />
    )
}

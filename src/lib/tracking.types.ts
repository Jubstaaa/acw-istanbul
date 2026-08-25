export type MetaEventName = 'Contact' | 'Lead' | 'PageView'

declare global {
    interface Window {
        fbq?: (...args: unknown[]) => void
        gtag?: (...args: unknown[]) => void
    }
}

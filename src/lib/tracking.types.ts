export const META_EVENTS = ['Contact', 'Lead', 'PageView'] as const
export type MetaEventName = (typeof META_EVENTS)[number]

declare global {
    interface Window {
        fbq?: (...args: unknown[]) => void
        gtag?: (...args: unknown[]) => void
    }
}

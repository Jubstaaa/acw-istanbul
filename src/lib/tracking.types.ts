// The only events the browser may ask the server to forward to Meta. PageView
// comes from the inline pixel bootstrap in components/analytics.
export const META_EVENTS = ['Contact', 'Lead', 'PageView'] as const
export type MetaEventName = (typeof META_EVENTS)[number]

declare global {
    interface Window {
        fbq?: (...args: unknown[]) => void
        gtag?: (...args: unknown[]) => void
    }
}

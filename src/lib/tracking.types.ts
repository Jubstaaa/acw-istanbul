// The only events the browser may ask the server to forward to Meta.
export const META_EVENTS = ['Contact', 'Lead'] as const
export type MetaEventName = (typeof META_EVENTS)[number]

declare global {
    interface Window {
        fbq?: (...args: unknown[]) => void
        gtag?: (...args: unknown[]) => void
    }
}

/**
 * Sends a GA4 event through the Google tag that GTM_ID loads (see src/app/layout.tsx).
 *
 * The container is the Google tag GA4 created, so it understands gtag() commands. A gtag command
 * has to reach the dataLayer as an `arguments` object, not a plain array or object, which is why
 * this pushes `arguments` exactly as Google's own snippet does.
 *
 * Never put personal data (names, emails, phone numbers) in event params; GA4 forbids it.
 */
type EventParams = Record<string, string | number | boolean | undefined>

declare global {
    interface Window {
        dataLayer?: unknown[]
    }
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- params are read via `arguments`
function gtag(..._args: unknown[]) {
    window.dataLayer = window.dataLayer || []
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments)
}

export function trackEvent(name: string, params: EventParams = {}) {
    if (typeof window === 'undefined') return
    gtag('event', name, params)
}

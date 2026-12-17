// Remembers which platform first brought a visitor (from the utm_* tags on bio links) so a quote
// request can say "came from Instagram", even when it's sent days later from a different page.
//
// First touch wins: a visitor who arrives from LinkedIn and later returns by typing the URL still
// counts for LinkedIn. Stored for 90 days. No personal data, only the tag values.

const KEY = 'traffic_source'
const MAX_AGE_MS = 90 * 24 * 60 * 60 * 1000

type Stored = { source: string; medium: string; campaign: string; at: number }

function read(): Stored | null {
    try {
        const raw = localStorage.getItem(KEY)
        if (!raw) return null
        const data = JSON.parse(raw) as Stored
        return Date.now() - data.at < MAX_AGE_MS ? data : null
    } catch {
        return null
    }
}

/** Call once per page load. Saves the utm tags if this visit has them and none are stored yet. */
export function captureSource() {
    if (typeof window === 'undefined' || read()) return
    const params = new URLSearchParams(window.location.search)
    const source = params.get('utm_source')
    if (!source) return
    const data: Stored = {
        source: source.slice(0, 50),
        medium: (params.get('utm_medium') ?? '').slice(0, 50),
        campaign: (params.get('utm_campaign') ?? '').slice(0, 50),
        at: Date.now(),
    }
    try { localStorage.setItem(KEY, JSON.stringify(data)) } catch { /* storage blocked: skip */ }
}

/** e.g. "instagram / social / bio", or '' if the visitor didn't come through a tagged link. */
export function getSource(): string {
    if (typeof window === 'undefined') return ''
    const data = read()
    return data ? [data.source, data.medium, data.campaign].filter(Boolean).join(' / ') : ''
}

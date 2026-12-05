/**
 * Reads an environment variable defensively. Values pasted into the Vercel dashboard often carry
 * stray whitespace or wrapping quotes, and a variable that exists but is empty is still a string,
 * so `process.env.X ?? fallback` would use "" instead of the fallback. This trims, strips one pair
 * of surrounding quotes, and falls back when nothing is left.
 */
export function envValue(name: string, fallback = ''): string {
    const raw = process.env[name]?.trim() ?? ''
    const unquoted = raw.replace(/^(['"])(.*)\1$/, '$2').trim()
    return unquoted || fallback
}

/** Sender for the site's transactional email. shaulakelo.com is verified in Resend. */
export const DEFAULT_FROM_EMAIL = 'Shaul Akelo <noreply@shaulakelo.com>'

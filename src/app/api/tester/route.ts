// Tester sign-ups from the "Become a Tester" section on a case page (e.g. /case/rooted).
//
// Uses the same Resend setup as the quote form (see src/app/api/quote/route.ts and .env.example):
// RESEND_API_KEY to send and QUOTE_FROM_EMAIL as the sender. Sign-ups go to TESTER_TO_EMAIL,
// defaulting to testers@shaulakelo.com (forwarded by Cloudflare Email Routing). Without a key the
// sign-up is logged to the server console and still returns success.

import { DEFAULT_FROM_EMAIL, envValue } from "@/lib/env"

const TO = envValue('TESTER_TO_EMAIL', 'testers@shaulakelo.com')
const FROM = envValue('QUOTE_FROM_EMAIL', DEFAULT_FROM_EMAIL)

const MAX_FIELD = 200

const escapeHtml = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export async function POST(request: Request) {
    let form: FormData
    try {
        form = await request.formData()
    } catch {
        return Response.json({ error: 'Expected form data.' }, { status: 400 })
    }

    const value = (key: string) => ((form.get(key) as string | null)?.trim() ?? '').slice(0, MAX_FIELD)

    // Honeypot filled in: a bot. Answer as if it worked so it doesn't retry.
    if (value('website')) return Response.json({ ok: true })

    const app = value('app')
    const fullName = value('fullName')
    const email = value('email')

    if (!app || !fullName || !email) {
        return Response.json({ error: 'Name and Google account email are required.' }, { status: 400 })
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return Response.json({ error: 'That email address looks invalid.' }, { status: 400 })
    }

    const rows: [string, string][] = [
        ['App', app],
        ['Name', fullName],
        ['Google account', email],
        ['Phone model', value('device')],
        ['Location', value('location')],
    ].filter(([, v]) => v !== '') as [string, string][]

    const html = `<h2>New ${escapeHtml(app)} tester</h2><p>Add this Google account to the testers list in Play Console, then send the opt-in link.</p><table cellpadding="6">${rows
        .map(([k, v]) => `<tr><td><strong>${escapeHtml(k)}</strong></td><td>${escapeHtml(v)}</td></tr>`)
        .join('')}</table>`

    const apiKey = envValue('RESEND_API_KEY')
    if (!apiKey) {
        console.warn('[tester] RESEND_API_KEY is not set — logging sign-up instead of emailing.')
        console.info('[tester]', Object.fromEntries(rows))
        return Response.json({ ok: true, delivered: false })
    }

    const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            from: FROM,
            to: [TO],
            reply_to: email,
            subject: `${app} tester sign-up — ${fullName}`,
            html,
        }),
    })

    if (!res.ok) {
        const detail = await res.text().catch(() => '')
        console.error('[tester] Resend rejected the request:', res.status, detail)
        return Response.json({ error: `Could not send right now. Please email ${TO} directly.` }, { status: 502 })
    }

    return Response.json({ ok: true, delivered: true })
}

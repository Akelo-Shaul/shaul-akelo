'use client'

import { useEffect } from 'react'
import { trackEvent } from '@/lib/analytics'
import { getSource } from '@/lib/source'

/**
 * Records a `contact_click` GA4 event whenever any email, phone or WhatsApp link on the site is
 * clicked. One delegated listener covers every mailto:/tel:/wa.me link (contact page, menu,
 * footer) without touching those components. Renders nothing.
 */
export default function ContactLinkTracker() {
    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            const link = (e.target as Element | null)?.closest?.('a[href^="mailto:"], a[href^="tel:"], a[href^="https://wa.me/"]')
            if (!link) return
            const href = link.getAttribute('href') ?? ''
            trackEvent('contact_click', {
                method: href.startsWith('tel:') ? 'phone' : href.startsWith('https://wa.me/') ? 'whatsapp' : 'email',
                page_path: window.location.pathname,
                // Which platform first brought them here (lib/source.ts), as on quote leads.
                source: getSource() || undefined,
            })
        }
        document.addEventListener('click', onClick, { capture: true })
        return () => document.removeEventListener('click', onClick, { capture: true })
    }, [])

    return null
}

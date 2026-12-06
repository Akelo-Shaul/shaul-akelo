'use client'

import { useEffect } from 'react'
import { trackEvent } from '@/lib/analytics'

/**
 * Records a `contact_click` GA4 event whenever any email or phone link on the site is clicked.
 * One delegated listener covers every mailto:/tel: link (contact page, menu, footer) without
 * touching those components. Renders nothing.
 */
export default function ContactLinkTracker() {
    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            const link = (e.target as Element | null)?.closest?.('a[href^="mailto:"], a[href^="tel:"]')
            if (!link) return
            const href = link.getAttribute('href') ?? ''
            trackEvent('contact_click', {
                method: href.startsWith('tel:') ? 'phone' : 'email',
                page_path: window.location.pathname,
            })
        }
        document.addEventListener('click', onClick, { capture: true })
        return () => document.removeEventListener('click', onClick, { capture: true })
    }, [])

    return null
}

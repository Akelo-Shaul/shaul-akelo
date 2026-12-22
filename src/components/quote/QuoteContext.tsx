'use client'
import { createContext, useCallback, useContext, useState, ReactNode } from "react"

type QuoteContextValue = {
    open: boolean
    openQuote: () => void
    /** Open the drawer with these services already ticked, e.g. from a Discovery Sprint button. */
    openQuoteWith: (services: string[]) => void
    /** Services to preselect when the drawer opens; a plain openQuote() resets it to null. */
    presetServices: string[] | null
    closeQuote: () => void
}

const QuoteContext = createContext<QuoteContextValue | null>(null)

/**
 * Drawer open/closed state, lifted to a provider because the triggers (the header CTA and the
 * bottom-nav menu CTA) live in a different subtree from the drawer itself, which is mounted at
 * the layout root so it can sit outside the pushed page wrapper.
 */
export function QuoteProvider({ children }: { children: ReactNode }) {
    const [open, setOpen] = useState(false)
    const [presetServices, setPresetServices] = useState<string[] | null>(null)
    // Takes no arguments on purpose: it is passed straight to onClick, so it must ignore the event.
    const openQuote = useCallback(() => { setPresetServices(null); setOpen(true) }, [])
    const openQuoteWith = useCallback((services: string[]) => { setPresetServices(services); setOpen(true) }, [])
    const closeQuote = useCallback(() => setOpen(false), [])

    return (
        <QuoteContext.Provider value={{ open, openQuote, openQuoteWith, presetServices, closeQuote }}>
            {children}
        </QuoteContext.Provider>
    )
}

export function useQuote() {
    const ctxt = useContext(QuoteContext)
    if (!ctxt) throw new Error('useQuote must be inside <QuoteProvider>')
    return ctxt
}

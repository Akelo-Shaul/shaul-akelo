'use client'
import Button from "../ui/Button"
import { useQuote } from "../quote/QuoteContext"
import { trackEvent } from "@/lib/analytics"
import { getSource } from "@/lib/source"
import { discoverySprint } from "@/data/sprint"

type Props = {
    /** Where the click came from, for GA4 (e.g. 'home', 'sprint_page', 'services', 'start'). */
    placement: string
    label?: string
    light?: boolean
}

/** Opens the quote drawer with "Discovery Sprint" already ticked. */
export default function SprintButton({ placement, label = 'START A DISCOVERY SPRINT', light }: Props) {
    const { openQuoteWith } = useQuote()
    return (
        <Button
            label={label}
            light={light}
            onClick={() => {
                trackEvent('sprint_quote_click', { placement, source: getSource() || undefined })
                openQuoteWith([discoverySprint.quoteService])
            }}
        />
    )
}

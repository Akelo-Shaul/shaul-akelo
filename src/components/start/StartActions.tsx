'use client'
import Button from "../ui/Button"
import { useQuote } from "../quote/QuoteContext"
import { trackEvent } from "@/lib/analytics"
import { getSource } from "@/lib/source"

const track = (name: string) => trackEvent(name, { page: 'start', source: getSource() || undefined })

/** Primary calls to action: the quote drawer, plus the booking link once there is one. */
export function StartCTAs({ bookingUrl }: { bookingUrl: string | null }) {
    const { openQuote } = useQuote()
    return (
        <div className="flex flex-wrap gap-3">
            <Button label="GET A QUOTE" onClick={() => { track('start_quote_click'); openQuote() }} />
            {bookingUrl && (
                <Button
                    label="BOOK A CALL"
                    href={bookingUrl}
                    external
                    outline
                    textColor="text-black"
                    onClick={() => track('start_booking_click')}
                />
            )}
        </div>
    )
}

export function DownloadLink({ file }: { file: string }) {
    return (
        <a
            href={file}
            download
            onClick={() => track('start_download')}
            className="inline-flex w-fit items-center bg-black px-6 py-2.5 text-[10px] font-semibold uppercase tracking-widest text-white"
        >
            Download free
        </a>
    )
}

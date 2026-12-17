import type { Metadata } from "next"
import Button from "@/components/ui/Button"
import SectionLabel from "@/components/ui/SectionLabel"

export const metadata: Metadata = {
    title: 'Page not found',
    robots: { index: false },
}

// Replaces Next's default 404, whose small "This page could not be found." was hard to read.
// Dark on purpose: a 404 can appear at any URL, so the header can't know to switch to dark text
// (see lightRoutes in Header.tsx). On black, its default white text stays readable.
export default function NotFound() {
    return (
        <section className="bg-black text-white min-h-dvh px-5 md:px-8 pt-30 md:pt-40 pb-20 flex flex-col justify-center gap-8">
            <SectionLabel label="404" />
            <h1 className="text-6xl md:text-8xl font-medium leading-none tracking-tight max-w-4xl">
                This page could not be found.
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 max-w-2xl">
                The link may be broken, or the page may have moved.
            </p>
            <div className="flex flex-wrap gap-3">
                <Button label="BACK TO HOME" href="/" light />
                <Button label="SEE THE WORK" href="/projects" outline textColor="text-white" />
            </div>
        </section>
    )
}

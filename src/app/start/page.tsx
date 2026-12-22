import type { Metadata } from "next"
import Link from "next/link"
import SectionLabel from "@/components/ui/SectionLabel"
import { StartCTAs, DownloadLink } from "@/components/start/StartActions"
import { bookingUrl, freeDownload, startOffer } from "@/data/start"
import { getService } from "@/data/services"
import { caseStudyProjects } from "@/data/projects"
import { REPLY_TIME } from "@/data/quote"
import { discoverySprint as sprint } from "@/data/sprint"
import SprintButton from "@/components/sprint/SprintButton"

// The page every social bio links to. Kept out of search results (noindex, and not in the
// sitemap): it repeats the services copy, and it exists for visitors arriving from a profile,
// not from Google.
export const metadata: Metadata = {
    title: 'Start here',
    description: startOffer.body,
    robots: { index: false, follow: true },
}

export default function StartPage() {
    const dataSlugs = getService('data-science')?.relatedProjects ?? []
    const dataCaseStudies = caseStudyProjects.filter((p) => dataSlugs.includes(p.slug))

    return (
        <div className="bg-white text-black">
            {/* Offer */}
            <section className="px-5 md:px-8 pt-30 md:pt-40 pb-16 flex flex-col gap-8">
                <SectionLabel label={startOffer.eyebrow} dark />
                <h1 className="text-4xl md:text-5xl md:font-medium max-w-xs md:max-w-2xl leading-tighter">
                    {startOffer.headline}
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl">{startOffer.body}</p>
                <StartCTAs bookingUrl={bookingUrl} />
                <p className="text-[11px] uppercase tracking-widest text-black/60">I reply {REPLY_TIME}</p>
            </section>

            {/* The fixed-price first step: social visitors are colder, so offer the small yes early. */}
            <section className="px-5 md:px-8 py-16 border-t border-black/10 flex flex-col gap-6">
                <SectionLabel label={`${sprint.name} · ${sprint.duration} · ${sprint.price}`} dark />
                <h2 className="text-3xl md:text-4xl md:font-medium max-w-2xl leading-tighter">
                    {sprint.headline}
                </h2>
                <p className="text-lg text-gray-600 max-w-3xl">{sprint.summary}</p>
                <ul className="flex flex-col gap-2 max-w-3xl">
                    {sprint.promises.map((p) => (
                        <li key={p.title} className="text-lg"><span className="font-medium">{p.title}.</span> <span className="text-gray-600">{p.body}</span></li>
                    ))}
                </ul>
                <div className="flex flex-wrap gap-3">
                    <SprintButton placement="start" />
                    <Link href={`/${sprint.slug}`} className="self-center text-xs font-bold uppercase tracking-widest hover:underline">What&apos;s included</Link>
                </div>
            </section>

            {/* Data case studies: appear once the data-science service lists them. */}
            {dataCaseStudies.length > 0 && (
                <section className="px-5 md:px-8 py-16 border-t border-black/10 flex flex-col gap-8">
                    <SectionLabel label="Data case studies" dark />
                    <ul className="flex flex-col border-t border-black/10 max-w-3xl">
                        {dataCaseStudies.map((p) => (
                            <li key={p.slug}>
                                <Link
                                    href={`/case/${p.slug}`}
                                    className="flex flex-col gap-2 py-6 border-b border-black/10 group"
                                >
                                    <span className="text-2xl font-medium group-hover:underline">{p.name}</span>
                                    <span className="text-gray-600">{p.description}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            {/* Free download: appears once data/start.ts has one. */}
            {freeDownload && (
                <section className="px-5 md:px-8 py-16 border-t border-black/10 flex flex-col gap-6">
                    <SectionLabel label="Free download" dark />
                    <h2 className="text-3xl md:text-4xl md:font-medium max-w-xl leading-tighter">
                        {freeDownload.title}
                    </h2>
                    <p className="text-lg text-gray-600 max-w-3xl">{freeDownload.description}</p>
                    <DownloadLink file={freeDownload.file} />
                </section>
            )}

            <section className="px-5 md:px-8 py-16 border-t border-black/10 flex flex-wrap gap-x-8 gap-y-3 text-xs font-bold uppercase tracking-widest">
                <Link href="/projects" className="hover:underline">All projects</Link>
                <Link href="/services" className="hover:underline">Services</Link>
                <Link href="/about" className="hover:underline">About</Link>
            </section>
        </div>
    )
}

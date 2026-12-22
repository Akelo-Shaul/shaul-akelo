import type { Metadata } from "next"
import Button from "@/components/ui/Button"
import SectionLabel from "@/components/ui/SectionLabel"
import SprintButton from "@/components/sprint/SprintButton"
import { discoverySprint as sprint } from "@/data/sprint"
import { REPLY_TIME } from "@/data/quote"
import { SITE_URL, SITE_NAME } from "@/lib/site"

// The link to paste into outreach messages, proposals and bios: one page that explains the
// fixed-price first step and opens the quote form with it preselected.

const description = `${sprint.duration}, ${sprint.price} fixed. ${sprint.summary}`

export const metadata: Metadata = {
    title: `${sprint.name} — ${sprint.price}`,
    description,
    alternates: { canonical: `/${sprint.slug}` },
    openGraph: {
        type: 'website',
        url: `/${sprint.slug}`,
        title: `${sprint.name} — ${SITE_NAME}`,
        description,
    },
}

export default function DiscoverySprintPage() {
    // `Service` with a priced `Offer`, provided by the organisation in the root layout (by @id).
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${SITE_URL}/${sprint.slug}#service`,
        name: sprint.name,
        description,
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: 'Worldwide',
        url: `${SITE_URL}/${sprint.slug}`,
        offers: {
            '@type': 'Offer',
            price: sprint.priceAmount,
            priceCurrency: sprint.priceCurrency,
            url: `${SITE_URL}/${sprint.slug}`,
        },
    }

    return (
        <div className="bg-white text-black">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
            />

            <section className="px-5 md:px-8 pt-30 md:pt-40 pb-16 flex flex-col gap-8">
                <SectionLabel label={`${sprint.name} · ${sprint.duration} · ${sprint.price}`} dark />
                <h1 className="text-4xl md:text-5xl md:font-medium max-w-xs md:max-w-3xl leading-tighter">
                    {sprint.headline}
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl">{sprint.summary}</p>
                <div className="flex flex-wrap gap-3">
                    <SprintButton placement="sprint_page" />
                    <Button label="ASK A QUESTION" href="/contact" outline textColor="text-black" />
                </div>
                <p className="text-[11px] uppercase tracking-widest text-black/60">
                    {sprint.price} fixed · I reply {REPLY_TIME}
                </p>
            </section>

            <section className="px-5 md:px-8 py-16 border-t border-black/10 grid gap-10 md:grid-cols-2 max-w-5xl">
                {sprint.promises.map((p) => (
                    <div key={p.title} className="flex flex-col gap-3">
                        <h2 className="text-2xl md:text-3xl md:font-medium leading-tighter">{p.title}</h2>
                        <p className="text-lg text-gray-600">{p.body}</p>
                    </div>
                ))}
            </section>

            <section className="px-5 md:px-8 py-16 border-t border-black/10 flex flex-col gap-8">
                <SectionLabel label="What you get" dark />
                <ul className="flex flex-col gap-4 max-w-2xl">
                    {sprint.includes.map((item) => (
                        <li key={item} className="text-xl border-b border-black/10 pb-4">
                            {item}
                        </li>
                    ))}
                </ul>
            </section>

            <section className="px-5 md:px-8 py-16 border-t border-black/10 flex flex-col gap-8">
                <SectionLabel label="How the week runs" dark />
                <ol className="flex flex-col max-w-3xl">
                    {sprint.steps.map((step) => (
                        <li key={step.when} className="grid gap-2 md:grid-cols-[10rem_1fr] border-b border-black/10 py-6">
                            <span className="text-xs font-bold uppercase tracking-widest">{step.when}</span>
                            <span className="text-xl">{step.what}</span>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="px-5 md:px-8 py-16 border-t border-black/10 flex flex-col gap-6">
                <h2 className="text-3xl md:text-4xl md:font-medium max-w-xl leading-tighter">
                    Already know exactly what you need?
                </h2>
                <p className="text-lg text-gray-600 max-w-3xl">
                    If your scope is already clear, skip the sprint and ask for a quote on the full project.
                </p>
                <div>
                    <Button label="GET IN TOUCH" href="/contact" outline textColor="text-black" />
                </div>
            </section>
        </div>
    )
}

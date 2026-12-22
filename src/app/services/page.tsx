import type { Metadata } from "next"
import Link from "next/link"
import { services } from "@/data/services"
import Button from "@/components/ui/Button"
import SprintButton from "@/components/sprint/SprintButton"
import { discoverySprint as sprint } from "@/data/sprint"
import SectionLabel from "@/components/ui/SectionLabel"
import { SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
    title: 'Services',
    description:
        // Was: ...and app design, plus video editing.
        'Software development, data science, and UI/UX design services from Nairobi — web apps, APIs, data pipelines, dashboards, and app design.',
    alternates: {
        canonical: '/services',
    },
    openGraph: {
        type: 'website',
        url: '/services',
        title: 'Services — Shaul Akelo',
        description:
            // Was: ...and app design, plus video editing.
            'Software development, data science, and UI/UX design services from Nairobi — web apps, APIs, data pipelines, dashboards, and app design.',
    },
}

// An ItemList of the service pages. This is the hub Google crawls to find them, and it
// mirrors the visible list below rather than describing anything that isn't on the page.
const listSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${SITE_URL}/services#list`,
    itemListElement: services.map((service, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: service.name,
        url: `${SITE_URL}/services/${service.slug}`,
    })),
}

export default function ServicesPage() {
    return (
        <div className="bg-white text-black">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }}
            />

            <section className="px-5 md:px-8 pt-30 md:pt-40 pb-16 flex flex-col gap-8">
                <SectionLabel label="Services" dark />
                <h1 className="text-4xl md:text-5xl md:font-medium max-w-xs md:max-w-2xl leading-tighter">
                    Software and data solutions for growing businesses
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl">
                    Web applications, data pipelines, and dashboards, from concept to deployment.
                    One developer who understands both the software and the data behind it.
                </p>
            </section>

            <section className="px-5 md:px-8 pb-16 flex flex-col">
                {services.map((service) => (
                    <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        className="group flex flex-col gap-3 border-t border-black/10 py-10"
                    >
                        <h2 className="text-3xl md:text-4xl md:font-medium leading-tighter group-hover:underline underline-offset-4">
                            {service.name}
                        </h2>
                        <p className="text-lg text-gray-600 max-w-3xl">{service.description}</p>
                    </Link>
                ))}
            </section>

            <section className="px-5 md:px-8 py-16 border-t border-black/10 flex flex-col gap-6">
                <h2 className="text-3xl md:text-4xl md:font-medium max-w-xl leading-tighter">
                    Not sure which one you need?
                </h2>
                {/* Was: "Most projects touch more than one. Share your idea and I'll shape it into a
                    proposal that covers the whole scope." Now points undecided visitors at the sprint. */}
                <p className="text-lg text-gray-600 max-w-3xl">
                    Start with a {sprint.name}: {sprint.duration.toLowerCase()}, {sprint.price} fixed. You get a
                    written scope, wireframes and a fixed estimate for the full build. Keep all of it
                    whatever you decide, and if you go ahead, the fee comes off the project price.
                </p>
                <div className="flex flex-wrap gap-3">
                    <SprintButton placement="services" />
                    <Button label="HOW IT WORKS" href={`/${sprint.slug}`} outline textColor="text-black" morph={false} />
                </div>
            </section>
        </div>
    )
}

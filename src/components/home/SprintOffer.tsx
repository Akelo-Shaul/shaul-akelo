import Button from "../ui/Button"
import SectionLabel from "../ui/SectionLabel"
import SprintButton from "../sprint/SprintButton"
import { discoverySprint as sprint } from "@/data/sprint"

/**
 * The fixed-price first step, placed right after the featured projects: visitors have just seen
 * the work, so this is where saying yes should be easiest.
 */
export default function SprintOffer() {
    return (
        <section className="bg-[#854836] text-white px-5 md:px-8 py-20 md:py-32">
            <div className="grid gap-12 md:grid-cols-2 md:gap-16 items-start">
                <div className="flex flex-col gap-8">
                    <SectionLabel label={`${sprint.name} · ${sprint.duration} · ${sprint.price}`} />
                    <h2 className="text-3xl md:text-5xl md:font-medium leading-tighter max-w-xl">
                        {sprint.headline}
                    </h2>
                    <p className="text-lg text-white/70 max-w-xl">{sprint.summary}</p>
                    <div className="flex flex-wrap gap-3">
                        <SprintButton placement="home" light />
                        <Button label="WHAT'S INCLUDED" href={`/${sprint.slug}`} outline />
                    </div>
                </div>

                <ul className="flex flex-col border-t border-white/15">
                    {sprint.promises.map((p) => (
                        <li key={p.title} className="flex flex-col gap-2 py-6 border-b border-white/15">
                            <span className="text-xl font-medium">{p.title}</span>
                            <span className="text-white/70">{p.body}</span>
                        </li>
                    ))}
                    <li className="flex items-baseline justify-between gap-6 py-6 border-b border-white/15">
                        <span className="text-xl font-medium">Fixed price</span>
                        <span className="text-3xl md:text-4xl font-medium">{sprint.price}</span>
                    </li>
                </ul>
            </div>
        </section>
    )
}

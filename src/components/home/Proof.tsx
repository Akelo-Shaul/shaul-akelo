import Image from "next/image";
import SectionLabel from "../ui/SectionLabel";
import { clientLogos, stats } from "@/data/proof";

// Results and client logos. Each block renders only once its data in
// data/proof.ts is filled in; with none of it filled in, the section renders nothing.
export default function Proof() {
    // Years of experience live in the home About section (components/home/About.tsx) instead.
    const hasStats = stats.length > 0
    if (!hasStats && clientLogos.length === 0) return null

    return (
        <section className="bg-white w-full p-5 md:p-8 text-black">
            <div className="border-t border-gray-300 pt-4">
                <SectionLabel label="TRACK RECORD" dark />

                {hasStats && (
                    <dl className="grid grid-cols-2 md:grid-cols-4 gap-8 my-10 md:my-16">
                        {stats.map((s) => (
                            <div key={s.label} className="flex flex-col-reverse gap-2">
                                <dt className="text-xs uppercase tracking-widest text-black/60">{s.label}</dt>
                                <dd className="text-4xl md:text-5xl font-medium">{s.value}</dd>
                            </div>
                        ))}
                    </dl>
                )}

                {clientLogos.length > 0 && (
                    <div className="my-10 md:my-16">
                        <p className="mb-6 text-xs uppercase tracking-widest text-black/60">Trusted by</p>
                        <ul className="flex flex-wrap items-center gap-x-12 gap-y-8">
                            {clientLogos.map((logo) => {
                                const img = (
                                    <Image
                                        src={logo.src}
                                        alt={logo.name}
                                        width={140}
                                        height={48}
                                        className="h-10 w-auto object-contain grayscale opacity-70 transition hover:grayscale-0 hover:opacity-100"
                                    />
                                )
                                return (
                                    <li key={logo.name}>
                                        {logo.href ? (
                                            <a href={logo.href} target="_blank" rel="noopener noreferrer">{img}</a>
                                        ) : img}
                                    </li>
                                )
                            })}
                        </ul>
                    </div>
                )}
            </div>
        </section>
    )
}

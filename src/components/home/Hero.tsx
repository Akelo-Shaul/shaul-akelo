'use client'
import Image from "next/image"
import { useEffect,useRef } from "react"
import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap"
import { useLoader } from "../layout/LoaderContext"
import SectionLabel from "../ui/SectionLabel"

export default function Hero() {

    const { introDone } = useLoader()

    const heroRef = useRef<HTMLDivElement | null>(null)
    const containerRef = useRef<HTMLDivElement | null>(null);
    const imageRef = useRef<HTMLDivElement | null>(null);
    const herotitleRef = useRef<HTMLHeadingElement | null>(null)

    useEffect(() => {
    if (!introDone) return;
    if (!imageRef.current) return;

    const ctxt = gsap.context(() => {
        gsap.to(imageRef.current, {
            yPercent: 50,
            ease: 'none',
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
            },
        });

        let heroSplit: SplitText | null = null
        if (herotitleRef.current) {
            heroSplit = new SplitText(herotitleRef.current, {
                aria: "none",
                type: "lines",
                linesClass: "line"
            })

            // Create clipping wrappers
            heroSplit.lines.forEach((line) => {
                const wrapper = document.createElement("div")

                wrapper.style.overflow = "hidden"
                wrapper.style.paddingBottom = "0.2em"
                wrapper.style.marginBottom = "0.1em"

                line.parentNode?.insertBefore(wrapper, line)
                wrapper.appendChild(line)
            })
            
            gsap.from(heroSplit.lines, {
                yPercent: 120,
                duration: 3,
                stagger: 0.08,
                ease: "expo.out",
                delay: 0.4
            })
        }
    }, containerRef)

    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 1800);

    return () => {
        clearTimeout(refreshTimer);
        ctxt.revert();
    };
    }, [introDone]);

    return (
        <section ref={heroRef} className="hero relative w-full min-h-dvh">

            <div ref={containerRef} className="absolute inset-0 overflow-hidden">
                <div ref={imageRef} className="absolute inset-0 opacity-80">
                    {/* Decorative backdrop: Kenya county map with a dashboard and a mobile app.
                        The image is already dark, with a calm band behind the headline, so it only
                        needs light dimming. q=75 keeps the thin map lines from smearing; the
                        source is ~70 KB, so the LCP payload stays small. */}
                    <Image src="/hero.webp" alt="" fill priority quality={75} className="object-cover" />
                </div>
            </div>

            <div className="relative z-10 w-full h-[100vh] flex flex-col pb-30 ">

                <div className="flex-1" />
                {/* h1, not p: this is the page's actual headline, and every page should mark its
                    topic up as a heading. Tailwind's preflight resets heading font-size/weight to
                    inherit, so the tag change is purely semantic — the classes still drive the look. */}
                <h1 ref={herotitleRef} className="herotitle text-white text-4xl md:text-5xl md:font-medium text-center max-w-xs md:max-w-2xl mx-auto leading-tighter">
                    Building data-driven software for businesses that move fast.
                </h1>
                
            </div>

            <div className="relative w-full pb-10 md:pb-40 overflow-x-clip  p-5 md:p-8">       

                <div className="grid grid-cols-1 md:grid-cols-3 items-start gap-x-6">

                    <div className="hidden md:block row-span-2"/>

                    <div className="col-span-1 md:col-start-2 md:col-span-2 h-px bg-white/30 mb-6 ml-0 md:ml-28" />

                    <div className="justify-self-start md:justify-self-center mb-6">
                        <SectionLabel label="Software Development · Data Science" />
                    </div>

                    {/* Right — description */}
                    <p className="justify-self-start md:justify-self-end text-white text-sm font-medium max-w-xs leading-relaxed">
                        I design and engineer web applications, data pipelines, and interactive dashboards — from concept to deployment.
                    </p>

                </div>
                
            </div>
            
        </section>
    )

}
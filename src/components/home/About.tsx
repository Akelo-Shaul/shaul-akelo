import { useEffect, useRef } from "react";
import Button from "../ui/Button";
import { gsap, SplitText, ScrollTrigger } from "@/lib/gsap";
import { startYear } from "@/data/proof";
import SectionLabel from "../ui/SectionLabel";

export default function About() {
    const aboutRef = useRef<HTMLDivElement | null>(null)
    const aboutTextRef = useRef<HTMLParagraphElement | null>(null)
    
    useEffect(() => {

        const ctx = gsap.context(() => {
            let aboutTextSplit: SplitText | null = null
            if (aboutTextRef.current) {
                aboutTextSplit = new SplitText(aboutTextRef.current, {
                    aria: "none",
                    type: "lines",
                    linesClass: "line"
                })
    
                //clipping wrappers
                aboutTextSplit.lines.forEach((line) => {
                    const wrapper = document.createElement("div")
    
                    wrapper.style.overflow = "hidden"
                    wrapper.style.paddingBottom = "0.2em"
                    wrapper.style.marginBottom = "0.1em"
    
                    line.parentNode?.insertBefore(wrapper, line)
                    wrapper.appendChild(line)
                })
    
                gsap.from(aboutTextSplit.lines, {
                    yPercent: 120,
                    duration: 3,
                    stagger: 0.08,
                    ease: "expo.out",
                    scrollTrigger: {
                        trigger: aboutRef.current,
                        start: "top 80%",
                    }
                })
            }
        })
        
        const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 1800);
    
        return () => {
            clearTimeout(refreshTimer);
            ctx.revert();
        };

    }, [])

    
    return (
        <section ref={aboutRef} className="about min-h-[60vh] md:min-h-[80vh] w-full bg-white flex flex-col md:items-center justify-center gap-4 md:gap-10 p-5 md:p-8">
            <SectionLabel label="ABOUT SHAUL AKELO" dark />

            <p ref={aboutTextRef} className="md:text-center text-black text-3xl md:text-5xl font-medium max-w-3xl">
            I&apos;m a software developer and data
            scientist based in Nairobi. I build
            full-stack web applications and data
            solutions that help businesses make
            better decisions, faster.
            </p>

            {/* Experience line, in the display serif and grey so it reads as an aside to the
                statement above. The year count comes from data/proof.ts and updates itself. */}
            {startYear !== null && (
                <p className="md:text-center font-sans italic text-gray-500 text-xl md:text-2xl">
                    {new Date().getFullYear() - startYear} years of programming, since {startYear}
                </p>
            )}

            <Button label="WHO I AM" href="/about" />
        </section>
    )
}
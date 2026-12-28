'use client'

import Image from "next/image";
import SectionLabel from "../ui/SectionLabel";
import { useLoader } from "../layout/LoaderContext";
import { useQuote } from "../quote/QuoteContext";
import { useEffect, useRef } from "react";
import { gsap, SplitText, ScrollTrigger } from "@/lib/gsap";
import { REPLY_TIME } from "@/data/quote";
import { WHATSAPP_URL } from "@/lib/site";

export default function ContactInfo() {

    const { introDone } = useLoader()
    const { openQuote } = useQuote()

    const contactInfoRef = useRef<HTMLDivElement | null>(null)
    const contactInfoTextRef = useRef<HTMLHeadingElement | null>(null)
    const imgSectRef = useRef<HTMLDivElement | null>(null)
    const imgSectTextRef = useRef<HTMLHeadingElement | null>(null)

    useEffect(() => {
        if (!introDone) return;

        const ctxt = gsap.context(() => {
            let contactInfoSplit: SplitText | null = null

            if (contactInfoTextRef.current) {
                contactInfoSplit = new SplitText(contactInfoTextRef.current, {
                    aria: "none",
                    type: "lines",
                    linesClass: "line"
                })

                // Create clipping wrappers
                contactInfoSplit.lines.forEach((line) => {
                    const wrapper = document.createElement("div")

                    wrapper.style.overflow = "hidden"
                    wrapper.style.paddingBottom = "0.2em"
                    wrapper.style.marginBottom = "0.1em"

                    line.parentNode?.insertBefore(wrapper, line)
                    wrapper.appendChild(line)
                })

                gsap.from(contactInfoSplit?.lines, {
                    yPercent: 120,
                    duration: 3,
                    stagger: 0.08,
                    ease: "expo.out",
                    delay: 0.4
                })
            }

            if (imgSectTextRef.current) {
                const imgSectSplit = new SplitText(imgSectTextRef.current, {
                    aria: "none",
                    type: "lines,words",
                    linesClass: "line"
                })

                // Create clipping wrappers
                imgSectSplit.lines.forEach((line) => {
                    const wrapper = document.createElement("div")   

                    wrapper.style.overflow = "hidden"

                    line.parentNode?.insertBefore(wrapper, line)
                    wrapper.appendChild(line)
                })

                gsap.from(imgSectSplit.lines, {
                    yPercent: 120,
                    duration: 3,
                    stagger: 0.08,
                    scrollTrigger: {
                        trigger: imgSectRef.current,
                        start: "top 80%",   // fire as the section enters the viewport
                    },
                    ease: "expo.out",
                })
            }

        }, contactInfoRef)

        // Recompute trigger positions once the layout/images have settled.
        const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 1800)

        return () => {
            clearTimeout(refreshTimer)
            ctxt.revert()
        }
    }, [introDone])

    return (
        <section ref={contactInfoRef} className="bg-white mb-15 pt-30 md:py-40 p-5 md:p-8">
            <div className="flex flex-col gap-8 my-10">
                <SectionLabel label="CONTACT" dark/>
                {/* h1, not p — see the note in home/Hero.tsx. */}
                <h1 ref={contactInfoTextRef} className="text-black text-4xl md:text-5xl md:font-medium  max-w-xs md:max-w-xl leading-tighter">Let&apos;s build something that works</h1>
            </div>

            <div className="md:my-20 flex  flex-col md:flex-row text-black border-t border-gray-300 pt-4 gap-8">
                <div className="flex-1">
                    <SectionLabel label="GET IN TOUCH" dark/>
                    <p className="mt-4 text-gray-600">I reply to every enquiry {REPLY_TIME}.</p>
                </div>
                <div className="flex flex-col md:flex-row flex-1 gap-4">
                    <div className="flex-1">
                        <p>Call Me</p>
                        <a href="tel:+254115089122" className="hover:underline">+254 115 089 122</a>
                    </div>
                    {/* Stacked like the "Need Help? / Worked With Me?" column below. */}
                    <div className="flex-1 flex flex-col gap-4">
                        <div>
                            <p>Email Me</p>
                            <a href="mailto:hello@shaulakelo.com" className="hover:underline">hello@shaulakelo.com</a>
                        </div>
                        <div>
                            <p>Chat on WhatsApp</p>
                            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:underline">
                                +254 115 089 122
                            </a>
                        </div>
                    </div>
                </div>

            </div>

            <div className="my-8 md:my-20 flex flex-col md:flex-row text-black border-t border-gray-300 pt-4 gap-8">
                <div className="flex-1">
                    <SectionLabel label="ADDRESS" dark/>
                </div>
                <div className="flex flex-col md:flex-row flex-1 gap-4">
                    <div className="flex-1">
                        {/* Links to the Google Business Profile — same entity as the sameAs entry
                            in the root layout's schema. */}
                        <a
                            href="https://g.page/r/CR9K1sTm5WS2EAI"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline"
                        >
                            Nairobi, Kenya
                        </a>
                        <p className="text-gray-600">Working with clients worldwide</p>
                    </div>
                    <div className="flex-1 flex flex-col gap-4">
                        <div>
                            <p>Need Help?</p>
                            {/* Opens the quote drawer. Styled to match the links beside it
                                rather than as a filled button, so the columns stay balanced. */}
                            <button
                                type="button"
                                onClick={openQuote}
                                className="text-left hover:underline"
                            >
                                GET A QUOTE
                            </button>
                        </div>
                        <div>
                            <p>Worked With Me?</p>
                            <a
                                href="https://g.page/r/CR9K1sTm5WS2EAI/review"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:underline"
                            >
                                LEAVE A GOOGLE REVIEW
                            </a>
                        </div>
                    </div>
                </div>

            </div>

            {/* Content-sized blocks centred together, so whitespace sits on the outer
                edges instead of pooling between the text and image. */}
            <div ref={imgSectRef} className="flex flex-col md:flex-row items-center justify-center text-black gap-10 md:gap-4 md:p-10">
                {/* Text */}
                <div className="flex flex-col gap-10 md:gap-16 w-full md:max-w-2xl">
                    <h3 ref={imgSectTextRef} className="text-3xl md:text-4xl font-medium text-gray-900">Share your idea, and I’ll turn it into a detailed proposal covering scope, timeline, and cost.</h3>
                    <div className="flex flex-col gap-3 max-w-xs md:ml-auto md:mr-20">
                        <SectionLabel label="Have a clear vision in mind?" dark/>
                        <p className="md:text-sm text-gray-600 mt-2">If you already have a concept or clear idea for your digital project, you can request a tailored quote right away. Fill in the form with as much detail as possible, and I’ll translate it into a precise proposal that fits your needs.</p>
                    </div>
                </div>

                {/* Image */}
                <div className="w-full md:max-w-[500px]">
                    <Image
                        src="/alexander.webp"
                        alt="A marble statue of a classical commander making a call to Shaul Akelo"
                        width={700}
                        height={300}
                        className="w-full h-auto"
                    />
                </div>
            </div>
        </section>
    )
}
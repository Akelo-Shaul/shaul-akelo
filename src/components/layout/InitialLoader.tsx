'use client'
import { useEffect, useRef, useState } from 'react'
import { gsap } from '@/lib/gsap'
import { useLoader } from './LoaderContext'

const TEXT = 'SHAUL AKELO'

// The rise-in runs in CSS (see .intro-char in globals.css) rather than GSAP, so it starts at
// first paint instead of waiting for the JS bundle to download and hydrate. This text is the
// page's LCP element — everything else sits behind the loader — so on a throttled phone the
// old JS-driven reveal pushed LCP to ~4s. These constants mirror the CSS timing.
const IN_DURATION = 1      // s, per char
const IN_STAGGER = 0.05    // s between chars
const HOLD = 0.4           // s the full word stays up before leaving
const IN_TOTAL = IN_DURATION + IN_STAGGER * (TEXT.length - 1)

export default function InitialLoader() {
  const { markIntroDone } = useLoader()
  const [visible, setVisible] = useState(true)
  const textRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!textRef.current) return
    const chars = textRef.current.querySelectorAll<HTMLElement>('.intro-char')

    // The CSS animation began around first contentful paint; only wait for whatever is left of
    // it plus the hold, so a slow hydration doesn't add its delay on top.
    const fcp = performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? 0
    const elapsed = (performance.now() - fcp) / 1000
    const wait = Math.max(0, IN_TOTAL + HOLD - elapsed)

    let hideTimer: ReturnType<typeof setTimeout> | undefined
    const tl = gsap.timeline({ delay: wait })
    tl.to(chars, {
      yPercent: -100,
      opacity: 0,
      duration: 0.6,
      stagger: 0.03,
      ease: 'expo.in',
    })
    .call(() => {
        markIntroDone()
        hideTimer = setTimeout(() => setVisible(false), 1600)
    })

    return () => { tl.kill(); clearTimeout(hideTimer) }
  }, [markIntroDone])

  if (!visible) return null

  return (
    <div className="fixed inset-0 z-[9] flex items-center justify-center bg-[#e8e5e1]">
      <div className="overflow-hidden">
        {/* role="img" + aria-label: a label isn't allowed on a plain div, and the per-letter
            spans would otherwise be read out one letter at a time. */}
        <div
          ref={textRef}
          role="img"
          aria-label={TEXT}
          className="intro-text text-black text-5xl font-semibold leading-none"
        >
          {Array.from(TEXT).map((ch, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="intro-char"
              style={{ animationDelay: `${i * IN_STAGGER}s` }}
            >
              {ch === ' ' ? ' ' : ch}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

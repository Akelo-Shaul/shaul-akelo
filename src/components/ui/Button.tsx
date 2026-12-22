'use client'
import Link from "next/link"
import { useCallback, useEffect, useRef } from "react"
import { gsap, loadMorphSVG } from "@/lib/gsap"
import useReducedMotion from "@/hooks/useReducedMotion"
import { ARROW_PATH, ROBOT_PATH } from "./morphPaths"

type Props = {
    label: string
    href?: string
    outline?: boolean
    light?: boolean      // white fill with black text, for contrast on dark backgrounds
    bg?: string          // custom fill as a Tailwind class (e.g. 'bg-[#8D742A]'); overrides light/black
    textColor?: string
    onClick?: () => void
    external?: boolean   // open the href in a new tab (for off-site links)
    morph?: boolean      // arrow-to-robot hover icon; opt out where several buttons sit together
    fullWidth?: boolean  // block CTA that fills its container (the bottom-nav menu)
    iconOnly?: boolean   // just the icon, larger; the label stays for screen readers (the mobile header)
    type?: 'button' | 'submit'  // for the <button> form only; 'submit' makes it a form's submit button
    disabled?: boolean
}

export default function Button({
    label,
    href,
    outline,
    light,
    bg,
    textColor = light ? "text-black" : "text-white",
    onClick,
    external,
    morph = true,
    fullWidth,
    iconOnly,
    type,
    disabled,
}: Props) {
    const sizing = iconOnly
        ? 'inline-flex items-center justify-center p-2'
        : fullWidth
        ? 'flex w-full items-center justify-center px-6 py-3'
        // inline-flex so the box hugs the label: as a plain inline <a>, the 10px label sat on the
        // parent font's baseline and the parent's descender space padded out the bottom.
        : 'inline-flex w-fit items-center px-6 py-2.5'
    const classes = `${sizing}  ${textColor} ${bg ?? (outline ? '' : light ? 'bg-white' : 'bg-black')}`

    const pathRef = useRef<SVGPathElement>(null)
    const ready = useRef(false)          // plugin loaded, so morphing back is safe
    const reducedMotion = useReducedMotion()
    // Icon-only buttons rest on the robot and morph to the arrow on hover; the rest do the reverse.
    const restPath = iconOnly ? ROBOT_PATH : ARROW_PATH
    const hoverPath = iconOnly ? ARROW_PATH : ROBOT_PATH

    useEffect(() => () => {
        if (pathRef.current) gsap.killTweensOf(pathRef.current)
    }, [])

    // Two explicit tweens rather than a paused timeline played/reversed: reversing a completed
    // MorphSVG timeline did not restore the original `d`, and `overwrite: 'auto'` handles rapid
    // in/out hovers cleanly by cancelling the in-flight tween.
    const morphTo = (d: string) => {
        if (!pathRef.current) return
        gsap.to(pathRef.current, {
            morphSVG: d,
            duration: 0.45,
            ease: 'power2.inOut',
            overwrite: 'auto',
        })
    }

    // The plugin loads on first hover, not on mount: there are 9+ buttons across the site and
    // most are never hovered, so this keeps ~20KB off the initial page load on every route.
    const handleEnter = useCallback(async () => {
        if (!morph || reducedMotion) return
        await loadMorphSVG()
        ready.current = true
        morphTo(hoverPath)
    }, [morph, reducedMotion, hoverPath])

    const handleLeave = useCallback(() => {
        if (!ready.current) return       // never morphed, nothing to undo
        morphTo(restPath)
    }, [restPath])

    const inner = (
        <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-widest">
            {morph && (
                // currentColor so the icon follows `textColor` on both the filled and outline
                // variants. fillRule="evenodd" is required — the robot's eyes and mouth are holes
                // cut from its body outline, and without it the shape fills solid.
                <svg viewBox="0 0 1000 1000" className={`${iconOnly ? 'h-6 w-6' : 'h-3.5 w-3.5'} shrink-0`} aria-hidden>
                    <path ref={pathRef} d={restPath} fill="currentColor" fillRule="evenodd" />
                </svg>
            )}
            <span className={iconOnly ? 'sr-only' : undefined}>{label}</span>
        </span>
    )

    if (href) {
        return (
            <Link
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className={classes}
                // Links can carry an onClick too — the bottom-nav CTA needs it to close the menu.
                onClick={onClick}
                onMouseEnter={handleEnter}
                onMouseLeave={handleLeave}
            >
                {inner}
            </Link>
        )
    }

    return (
        <button
            type={type}
            disabled={disabled}
            className={`${classes} disabled:opacity-50`}
            onClick={onClick}
            onMouseEnter={handleEnter}
            onMouseLeave={handleLeave}
        >
            {inner}
        </button>
    )
}

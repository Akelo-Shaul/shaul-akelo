'use client'
import { useEffect } from "react"
import { captureSource } from "@/lib/source"

/** Saves the utm tags from a bio link on landing. See lib/source.ts. */
export default function SourceCapture() {
    useEffect(() => { captureSource() }, [])
    return null
}

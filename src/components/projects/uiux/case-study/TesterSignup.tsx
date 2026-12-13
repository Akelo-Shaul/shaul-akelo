'use client'

import { useState } from "react"
import { Project, TesterProgram, TESTER_ANCHOR } from "@/data/projects"
import Button from "@/components/ui/Button"
import { trackEvent } from "@/lib/analytics"

// Sign-up for an app that is still in a store testing track (Rooted, on Google Play closed
// testing). Play only lets a tester install once their Google account is on the track's tester
// list, so this collects that account and emails it to me via /api/tester; I add them by hand and
// send the opt-in link. Styled for the case page: white on the dark sticky backdrop.

const inputClass =
    'w-full border border-white/30 bg-transparent px-4 py-4 text-base text-white placeholder:text-white/40 focus:border-white focus:outline-none'

const labelClass = 'mb-3 block text-[11px] uppercase tracking-widest text-white/60'

export default function TesterSignup({ project, tester }: { project: Project; tester: TesterProgram }) {
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
    const [errorMsg, setErrorMsg] = useState('')

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setStatus('sending')
        setErrorMsg('')

        const form = new FormData(e.currentTarget)
        form.set('app', project.name)

        try {
            const res = await fetch('/api/tester', { method: 'POST', body: form })
            if (!res.ok) {
                const data = await res.json().catch(() => ({}))
                throw new Error(data.error ?? `Request failed (${res.status})`)
            }
            setStatus('sent')
            trackEvent('generate_lead', { lead_type: 'tester', app: project.name })
        } catch (err) {
            setStatus('error')
            setErrorMsg(err instanceof Error ? err.message : 'Something went wrong.')
        }
    }

    return (
        <section id={TESTER_ANCHOR} className="w-full flex flex-col pt-30 pb-20 scroll-mt-24">
            <div className="max-w-3xl">
                <p className="text-[11px] uppercase tracking-widest text-white/60">{tester.platform}</p>
                <h2 className="mt-4 text-5xl uppercase text-white">Become a Tester</h2>
                <p className="text-xl text-gray-300 mt-4">{tester.pitch}</p>
            </div>

            {status === 'sent' ? (
                <div className="mt-12 max-w-3xl border-t border-white/20 pt-10">
                    <p className="text-3xl text-white">You&apos;re on the list.</p>
                    <p className="mt-4 text-lg text-gray-300">
                        I&apos;ll add your Google account to the {project.name} testers and email you the link to
                        install the app from Google Play, usually within two working days.
                    </p>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="mt-12 grid max-w-3xl gap-8 border-t border-white/20 pt-10 md:grid-cols-2">
                    <div>
                        <label htmlFor="tester-name" className={labelClass}>Full name *</label>
                        <input id="tester-name" name="fullName" required autoComplete="name" className={inputClass} />
                    </div>
                    <div>
                        <label htmlFor="tester-email" className={labelClass}>Google account email *</label>
                        <input
                            id="tester-email"
                            name="email"
                            type="email"
                            required
                            autoComplete="email"
                            placeholder="you@gmail.com"
                            className={inputClass}
                        />
                    </div>
                    <div>
                        <label htmlFor="tester-device" className={labelClass}>Phone model</label>
                        <input id="tester-device" name="device" placeholder="e.g. Samsung A54" className={inputClass} />
                    </div>
                    <div>
                        <label htmlFor="tester-location" className={labelClass}>Country / city</label>
                        <input id="tester-location" name="location" autoComplete="address-level2" className={inputClass} />
                    </div>

                    {/* Honeypot: hidden from people, filled in by naive bots. The API drops any
                        submission that has it. */}
                    <div aria-hidden="true" className="hidden">
                        <label htmlFor="tester-website">Website</label>
                        <input id="tester-website" name="website" tabIndex={-1} autoComplete="off" />
                    </div>

                    <div className="md:col-span-2 flex flex-col gap-4">
                        <p className="text-sm text-white/60">
                            Use the Google account signed in to the Play Store on your Android phone; Google only
                            lets that account install test builds. Your details are used only to add you to the
                            testers list.
                        </p>
                        <div className="flex flex-wrap items-center gap-6">
                            <Button
                                type="submit"
                                label={status === 'sending' ? 'Sending…' : 'Join the testers'}
                                disabled={status === 'sending'}
                                light
                            />
                            {status === 'error' && (
                                <p role="alert" className="text-sm text-red-300">{errorMsg}</p>
                            )}
                        </div>
                    </div>
                </form>
            )}
        </section>
    )
}

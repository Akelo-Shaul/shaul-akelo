// Trust signals for the home page's "Track record" section (components/home/Proof.tsx).
//
// PENDING — fill these in with facts you can back up. Each part stays hidden until it has
// data, and the whole section stays hidden until at least one part does, so nothing here
// shows on the live site half-finished.

export type Stat = {
    value: string   // e.g. '25+', '10k'
    label: string   // e.g. 'Projects shipped', 'MazeMob installs on Google Play'
}

export type ClientLogo = {
    name: string    // used as the alt text
    src: string     // e.g. '/clients/citicloud.svg' (put the files in public/clients/)
    href?: string   // optional link to the client's site
}

// Year you started programming. Shown in the home About section as "N years of programming,
// since 2020"; the count updates itself. (Data science work started in 2026, so the count covers software only.)
export const startYear: number | null = 2020

// TODO: 2–4 results, e.g. projects shipped, app installs, users, uptime.
export const stats: Stat[] = []

// TODO: only clients who have agreed to their logo being shown. SVG preferred.
export const clientLogos: ClientLogo[] = []

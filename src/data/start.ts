// Content for /start, the landing page linked from every social bio.
//
// Each block below the offer is hidden until its data is filled in, so the page is safe to share
// now and grows as you add things. Items marked TODO are pending.

export const startOffer = {
    // Drafted from the services copy. Edit freely: this is the first thing social visitors read.
    eyebrow: 'Software Development · Data Science',
    headline: 'Software and dashboards for businesses that move fast.',
    body:
        'I build web and mobile apps, and turn the data you already have into dashboards you can act on. Tell me what you need and I’ll reply with a tailored proposal covering scope, timeline and cost.',
}

// TODO: your booking link (Calendly, Cal.com, Google Calendar appointment page…).
// While null, the page offers the quote form only.
export const bookingUrl: string | null = null

// TODO: the free download. Put the file in public/downloads/ and set `file` to its path,
// e.g. '/downloads/dashboard-checklist.pdf'. While null, the download block is hidden.
export const freeDownload: { title: string; description: string; file: string } | null = null

// Data case studies come from the data-science service's `relatedProjects` in data/services.ts.
// TODO: add the slugs there once the case studies exist; the /start section appears by itself.

// The link to put in each bio. `utm_source` is what GA4 and the quote email use to tell the
// platforms apart, so give every platform its own link and never reuse one across platforms.
export const bioLinks = {
    instagram: 'https://www.shaulakelo.com/start?utm_source=instagram&utm_medium=social&utm_campaign=bio',
    linkedin:  'https://www.shaulakelo.com/start?utm_source=linkedin&utm_medium=social&utm_campaign=bio',
    x:         'https://www.shaulakelo.com/start?utm_source=x&utm_medium=social&utm_campaign=bio',
    youtube:   'https://www.shaulakelo.com/start?utm_source=youtube&utm_medium=social&utm_campaign=bio',
    tiktok:    'https://www.shaulakelo.com/start?utm_source=tiktok&utm_medium=social&utm_campaign=bio',

    // WhatsApp sends no referrer, so an untagged link from it shows up in GA4 as "(direct)" and
    // can't be told apart from someone typing the URL. Tag every link you share there, and use
    // the campaign to tell the placements apart.
    whatsapp:       'https://www.shaulakelo.com/start?utm_source=whatsapp&utm_medium=social&utm_campaign=bio',     // Business profile "Website" field
    whatsappStatus: 'https://www.shaulakelo.com/start?utm_source=whatsapp&utm_medium=social&utm_campaign=status',  // Status updates
    whatsappChat:   'https://www.shaulakelo.com/start?utm_source=whatsapp&utm_medium=social&utm_campaign=chat',    // chats, groups, channel, broadcasts
} as const

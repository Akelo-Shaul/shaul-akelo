// The Discovery Sprint: a small, fixed-price first step before a full build.
//
// Written once here and read by every place that shows it: the /discovery-sprint page, the home
// page block, the services page, /start, the FAQ and the quote form. Change the price or wording
// here and it changes everywhere.

// Priced in US dollars for clients worldwide.
const PRICE = 'USD 100'

export const discoverySprint = {
    slug: 'discovery-sprint',
    name: 'Discovery Sprint',
    /** Shown as-is. Keep `priceAmount` in step: it feeds the page's structured data. */
    price: PRICE,
    priceAmount: 100,
    priceCurrency: 'USD',
    duration: 'One week',

    /** The quote-form option this offer preselects. Must match an entry in data/quote.ts. */
    quoteService: 'Discovery Sprint',

    headline: 'Not ready to commit to a full build? Start with one paid week.',
    summary:
        'In one week we turn your idea into a written scope, wireframes of the key screens, and a fixed price and timeline for the full build. You decide what happens next.',

    includes: [
        'A 60-minute kickoff call about your goals, users and constraints',
        'A written scope: what gets built, in what order, and what is left out',
        'Wireframes of the key screens, so you can see the product before paying to build it',
        'A fixed price and timeline for the full build',
        'What usually goes wrong on projects like yours, and how we would prevent it',
    ],

    steps: [
        { when: 'Day 1', what: 'Kickoff call. We agree the goal, the users and what success looks like.' },
        { when: 'Days 2–4', what: 'I map the screens and flows, sketch the wireframes, and check the technical risks.' },
        { when: 'Day 5', what: 'We walk through the scope, wireframes and fixed estimate together. You keep all of it.' },
    ],

    /** The two promises that make the first step safe. Shown together wherever the offer appears. */
    promises: [
        {
            title: 'Walk away and keep everything',
            body: 'The scope, wireframes and estimate are yours. Build with me, with someone else, or not at all.',
        },
        {
            title: 'The fee comes off the build',
            body: `If you go ahead with the full project, the ${PRICE} is deducted from the project price.`,
        },
    ],
} as const

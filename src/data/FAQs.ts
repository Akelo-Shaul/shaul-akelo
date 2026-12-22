import { REPLY_TIME } from "./quote"
import { discoverySprint as sprint } from "./sprint"

export type FAQ = {
    question: string
    answer: string
}

export const faqs: FAQ[] = [
    {
        question: 'What kind of work do you do?',
        answer: 'I build software and data solutions for businesses that move fast: full-stack web applications, APIs, and Android apps on the software side, data pipelines, analytics, and interactive dashboards on the data side, and UI/UX design for web and mobile apps.',
        // Video editing removed from this answer. Previous ending:
        // '... and UI/UX design for web and mobile apps. I also take on a small amount of video editing for brands and product launches.'
    },
    {
        question: 'Can I start small before committing to a full project?',
        answer: `Yes. The ${sprint.name} is ${sprint.duration.toLowerCase()} at a fixed ${sprint.price}: we agree the scope, I sketch wireframes of the key screens, and you get a fixed price and timeline for the full build. You keep everything whatever you decide, and if you go ahead, the ${sprint.price} comes off the project price.`,
    },
    {
        question: 'Who do you typically work with?',
        answer: 'Founders building a first product, and small and growing businesses that need custom software or want to make better use of their data. I am based in Nairobi, Kenya, and work remotely with clients worldwide.',
    },
    {
        question: 'How do I get a proposal for my project?',
        answer: `Share your idea through the Get a Quote form with as much detail as possible, including your budget and timeline. I'll review it and reply ${REPLY_TIME} with a tailored proposal covering scope, timeline, and cost.`,
    },
    {
        question: 'I already have a clear concept — can we skip ahead?',
        answer: 'Yes. If you have a defined idea or scope in mind, you can request a tailored quote right away by filling in the form — no need to start from a blank slate.',
    },
    {
        question: 'What does your process look like?',
        answer: 'Understand before building, refine before shipping. We agree the scope first, then move from design through development to deployment, with working progress shared along the way rather than only at the end.',
    },
    {
        question: 'How can I get in touch or book a consultation?',
        answer: 'Call +254 115 089 122 or email hello@shaulakelo.com. If you need guidance before committing to a project, you can also book a consultation.',
    },
]

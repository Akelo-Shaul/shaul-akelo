/**
 * The four things the studio sells, as pages someone can land on with hiring intent.
 *
 * Case studies rank for *projects* ("pizza app case study"); these rank for *hiring* ("data
 * dashboard developer"). They are different queries from different people at different stages,
 * which is why both exist.
 *
 * The copy here is drafted from what the site already claims elsewhere — the manifesto, the FAQs,
 * and the project descriptions — rather than inventing new promises. Edit freely: this is
 * marketing copy, and it should sound like you.
 */

export type ServiceSection = {
    heading: string
    body: string
}

export type Service = {
    slug: string
    /** Page headline and the name used in schema. */
    name: string
    /** One line under the headline. */
    tagline: string
    /** Meta description, and the schema `description`. Keep to ~155 characters. */
    description: string
    /** What the engagement actually includes — the scannable list. */
    includes: string[]
    /** Longer prose blocks. Each becomes an h2 plus a paragraph. */
    sections: ServiceSection[]
    /** Case-study slugs that demonstrate this service. Drives the "related work" links. */
    relatedProjects: string[]
}

export const services: Service[] = [
    {
        slug: 'web-development',
        name: 'Software Development',
        tagline: 'Web applications, APIs, and mobile apps built to hold up under real use.',
        description:
            'Full-stack software development in Nairobi — web applications, APIs, and Android apps, designed, engineered, and shipped end to end for growing businesses.',
        includes: [
            'Full-stack web applications (React, Next.js)',
            'REST APIs and backend architecture',
            'Android and mobile apps, shipped to the store',
            'Business websites and landing pages built to convert',
            'Performance, accessibility, and SEO groundwork',
        ],
        sections: [
            {
                heading: 'What you get',
                body: 'Software that is fast on real devices and real connections, and structured so the next developer to touch it can. I work from concept and interface design through engineering to deployment, and the handover includes the reasoning, not just the repository.',
            },
            {
                heading: 'How I work',
                body: 'Understand before building, refine before shipping. Scope is agreed before code is written, you see working progress as it happens rather than at the end, and every release is tested on the devices your customers actually use.',
            },
            {
                heading: 'Who this is for',
                body: 'Founders turning an idea into a first product, and businesses that have outgrown spreadsheets and off-the-shelf tools. If you already have a clear concept, we can skip discovery and quote directly from your scope.',
            },
        ],
        relatedProjects: ['rooted', 'courage-care-initiative' /* , 'mazemob' */],
    },
    {
        slug: 'data-science',
        name: 'Data Science & Dashboards',
        tagline: 'Turn the data you already have into decisions you can act on.',
        description:
            'Data science services — data pipelines, analytics, and interactive dashboards that turn raw business data into clear, timely decisions. Based in Nairobi, working worldwide.',
        includes: [
            'Interactive dashboards and KPI reporting',
            'Data pipelines, ETL, and automation',
            'Data cleaning, analysis, and modelling',
            'Data visualization for reports and stakeholders',
            'Dashboards embedded in your web application',
        ],
        sections: [
            {
                heading: 'What you get',
                body: 'A clear view of what is happening in your business, updated automatically instead of rebuilt by hand every week. Raw data is cleaned, connected, and presented in dashboards your team will actually open.',
            },
            {
                heading: 'How I work',
                body: 'We start from the decisions you need to make, not the data you happen to have. From there I map the sources, build a reliable pipeline, and design the dashboard around the few numbers that matter, then iterate with the people who use it.',
            },
            {
                heading: 'Who this is for',
                body: 'Teams drowning in spreadsheets, businesses that want to understand sales, customers, or operations better, and products that need analytics built in. Because I also build software, the data work plugs straight into your systems.',
            },
        ],
        relatedProjects: [],
    },
    {
        slug: 'ui-ux-design',
        name: 'UI/UX Design',
        tagline: 'Interfaces people move through without thinking about them.',
        description:
            'UI/UX design for web and mobile apps — user research, wireframes, prototypes, and design systems that reduce friction and are built with development in mind.',
        includes: [
            'User research and journey mapping',
            'Wireframes and interactive prototypes',
            'Web and mobile interface design',
            'Design systems and component libraries',
            'Usability testing and iteration',
        ],
        sections: [
            {
                heading: 'What you get',
                body: 'Designs that survive contact with engineering, because the person designing them also builds software. You get the flows, the screens, and the reasoning behind each decision, not a folder of unconnected mockups.',
            },
            {
                heading: 'How I work',
                body: 'I map the full user journey first, then prototype each interaction to minimise taps and cognitive load. Testing with real users guides the refinements, so choices are settled by evidence rather than opinion.',
            },
            {
                heading: 'Who this is for',
                body: 'Teams with a product that works but feels harder to use than it should, and founders starting something new who want the structure right before development begins. Design and build can be one engagement, with no handover gap between designer and developer.',
            },
        ],
        relatedProjects: ['pizza-app', 'courage-care-initiative'],
    },
    // Video editing is paused so the site sells one focus (software + data). Uncomment to bring it back.
    // {
    //     slug: 'video-editing',
    //     name: 'Video Editing',
    //     tagline: 'Clean, well-paced edits for brands and creators.',
    //     description:
    //         'Video editing for brands and creators — short-form social content, promotional videos, and product walkthroughs, cut to keep viewers watching.',
    //     includes: [
    //         'Short-form edits for Reels, TikTok, and YouTube Shorts',
    //         'Promotional and product videos',
    //         'Colour, sound, captions, and motion graphics',
    //     ],
    //     sections: [
    //         {
    //             heading: 'What you get',
    //             body: 'Edits with clear pacing, clean audio, and captions, delivered in the formats each platform needs. Often paired with a software or data project, so launch videos and product walkthroughs come from the same hands that built the product.',
    //         },
    //     ],
    //     relatedProjects: [],
    // },
]

export function getService(slug: string): Service | undefined {
    return services.find((s) => s.slug === slug)
}

export type SoftwareSubCategory = 'mobile' | 'web' | 'desktop' | 'iot'

export type UIUXSection =
  | { type: 'problem';         body: string }
  | { type: 'solution';        body: string }
  | { type: 'myRole';          body: string }
  | { type: 'designApproach';  body: string; image?: string }
  | { type: 'screen';          name: string; description: string; image?: string }
  | { type: 'result';          body: string }

export type Project = {
    slug: string
    name: string
    category: string
    description: string
    tags: string[]
    image?: string
    images?: string[]
    icon?: 'monitor' | 'globe' | 'fileText' | 'layers'
    subCategory?: SoftwareSubCategory
    sections?: UIUXSection[]   // only used by UI/UX projects
    website?: string           // live site — shows a "Visit Site" button when set
    playstore?: string         // Play Store listing — shows an "Open in Play Store" button
    sourceCode?: string        // public repo — shows a "View Code" button when set
    tester?: TesterProgram     // app in testing — adds a "Become a Tester" section to its case page
}

/** An app still in a store testing track, recruiting testers through its case page. */
export type TesterProgram = {
    /** Where the build is available, e.g. "Android · Google Play closed testing". */
    platform: string
    /** One or two sentences on what testers get and what is asked of them. */
    pitch: string
}

/** Anchor of the tester sign-up section on a case page. */
export const TESTER_ANCHOR = 'become-a-tester'

export type ProjectLink = { label: string; href: string; external?: boolean }

// Every external link a project card should surface, in display order.
// A project can have any combination — all three render side by side.
export function getProjectLinks(project: Project): ProjectLink[] {
    const links: ProjectLink[] = []
    if (project.playstore)  links.push({ label: 'Play Store',         href: project.playstore })
    if (project.website)    links.push({ label: 'Visit Site',         href: project.website })
    if (project.sourceCode) links.push({ label: 'View Code',          href: project.sourceCode })
    if (project.tester)     links.push({ label: 'Become a Tester',    href: `/case/${project.slug}#${TESTER_ANCHOR}`, external: false })
    return links
}

// Single primary link, for surfaces that only have room for one (website preferred, else Play Store).
export function getProjectLink(project: Project): string | undefined {
    return project.website || project.playstore
}

export const softwareProjects: Project[] = [
  // MazeMob (personal game) is hidden: it does not speak to client work. Uncomment to restore it.
  // {
  //   slug: 'mazemob',
  //   name: 'MazeMob',
  //   category: 'Software',
  //   subCategory: 'mobile',
  //   description: 'A published Android maze game — procedurally generated levels, touch-first controls, and a lightweight ad-supported build, designed, developed, and shipped end to end on Google Play.',
  //   tags: ['ANDROID DEVELOPMENT', 'MOBILE APP', 'GOOGLE PLAY'],
  //   icon: 'monitor',
  //   image: 'https://res.cloudinary.com/ddtzd3o9n/image/upload/v1785231263/maze_ksuh5g.png',
  //   playstore: 'https://play.google.com/store/apps/details?id=com.shaulakelo.mazemob',
  // },
  {
    slug: 'rooted',
    name: 'Rooted',
    category: 'Software',
    subCategory: 'mobile',
    description: 'A mobile-first cultural travel platform where travellers discover places through the people who live there. Local Cultural Keepers record and publish stories, get verified, and take paid bookings — across an Android/iOS app, an SEO-ready web app, and a REST API.',
    tags: ['REACT NATIVE', 'NEXT.JS', 'SUPABASE', 'FULL-STACK'],
    icon: 'monitor',
    image: '/projects/rooted.webp',
    website: 'https://rooted-web-eight.vercel.app',
    tester: {
      platform: 'Android · Google Play closed testing',
      pitch: 'Rooted is in closed testing on Google Play. Sign up with the Google account you use on your Android phone, and you will get early access to the app in exchange for honest feedback on stories, maps and bookings.',
    },
    sections: [
      { type: 'problem', body: 'Travel apps describe places from the outside. The people who actually carry a community\'s food, crafts and traditions have no simple way to tell those stories, protect what is sacred, or earn from sharing it, and travellers have no way to reach them directly.' },
      { type: 'solution', body: 'Rooted connects travellers (Explorers) with Cultural Keepers. Keepers narrate stories by voice, which are transcribed automatically, pinned to a map and published after moderation. Explorers browse a feed and a clustered discovery map, plan trips, message keepers and book guided experiences, with 85% of every booking going to the keeper.' },
      { type: 'myRole', body: 'Lead developer across the whole stack: monorepo architecture, database design and security, the React Native mobile app, the Next.js web app, the Hono REST API, background jobs, push notifications, CI/CD and Google Play releases.' },
      { type: 'screen', name: 'Mobile app', description: 'React Native (Expo) app for Android and iOS with separate worlds for Explorers, Keepers, Moderators and the Diaspora: story feed, audio player with transcripts, five-step story wizard with voice recording and photos, in-app chat with booking cards, trip planner and a notifications centre with push.' },
      { type: 'screen', name: 'Discover map', description: 'Mapbox map with clustering computed in Postgres, so the phone only receives what is on screen. Category and time-frame filters, and a swipeable preview of the stories inside each cluster.' },
      { type: 'screen', name: 'Web story pages', description: 'Next.js server-rendered story pages with canonical URLs, Open Graph images, JSON-LD and a sitemap, built to be found on Google. The opening of each story is free to read; the rest is cut on the server, so the keeper\'s full words never reach the page source.' },
      { type: 'screen', name: 'Trust and safety', description: 'Moderation queue with approve, request-edit and reject; a five-step keeper verification flow; community reports that auto-hide a story after three reports from the same community; paragraph-level sensitivity controls. Every rule is enforced in the database with row-level security and guard triggers, and checked by automated audit scripts.' },
      { type: 'screen', name: 'Living Archive and Community Treasury', description: 'Archived stories receive permanent citable IDs with APA and Chicago citations and an access portal for institutions. A share of platform revenue funds a quarterly Community Treasury, where verified keepers nominate and vote on cultural preservation projects, run by scheduled database jobs.' },
      { type: 'result', body: 'The web app is live, and the Android app is in testing on Google Play (version 0.1.6). Phase 1 — accounts, stories, voice transcription, maps, messaging, bookings, moderation and verification — is complete, with Phase 2 features such as the Living Archive and Community Treasury shipped on top.' },
    ],
  },
  {
    slug: 'courage-care-initiative',
    name: 'Courage & Care Initiative',
    category: 'Software',
    subCategory: 'web',
    description: 'A full website for a registered community-based organisation in Nairobi that connects young people affected by crises to health, psychosocial, legal and social support. Built with Next.js, including an interactive map of all 47 Kenyan counties.',
    tags: ['NEXT.JS', 'WEB DEVELOPMENT', 'NGO', 'INTERACTIVE MAPS'],
    icon: 'globe',
    image: '/projects/cci.webp',
    website: 'https://courage-care-initiative.vercel.app',
    sections: [
      { type: 'problem', body: 'Courage & Care Initiative (CCI) had its mission, programmes and track record spread across a concept note and an organisational profile, with no website to present them to partners, donors and the young people it serves.' },
      { type: 'solution', body: 'A complete organisational website that turns those documents into clear sections: who CCI is and how it is run, its eight programme areas, where it works, a resource centre, stories, and ways to donate or partner. All text lives in content files, so the organisation\'s updates do not require touching layout code.' },
      { type: 'myRole', body: 'Design and development end to end: information architecture, visual design and colour palette, front-end engineering in Next.js 16, React 19 and Tailwind CSS 4, the mapping components, and the project documentation that lets CCI maintain the content.' },
      { type: 'screen', name: 'Interactive Kenya map', description: 'A zoomable, draggable map of all 47 counties built with d3-geo and TopoJSON, with clickable counties, a county locator, list and map views, and a page for every county. An offices map shows where CCI operates.' },
      { type: 'screen', name: 'Programmes and resources', description: 'A What We Do section with one page per programme area, tabs, keyword filtering and pagination; a Resource Centre; a case-studies section with a reading-progress header; and story pages with breadcrumbs, pull quotes and related topics.' },
      { type: 'screen', name: 'Donations and partnership', description: 'A donation page with country picker, FAQs and a scam warning, and a validated donation form ready to connect to a payment provider such as M-Pesa. A Work With Us page sets out partnership priorities.' },
      { type: 'designApproach', body: 'A warm, dignified palette of deep teal, coral, cream and sand replaced the original red and navy, so the site feels supportive rather than alarming. Full-screen photographic heroes lead each page, menus open as full-screen panels, and a dedicated mobile menu keeps every section reachable on phones.' },
      { type: 'result', body: 'The site is live, with CCI\'s programmes, county pages, resources and stories in one place. Next up: connecting the donation form to a payment provider and adding CCI\'s reports and resources as they are published.' },
    ],
  },
  // Placeholder projects — kept for reference, uncomment to restore.
  // {
  //   slug: 'ashmead-barn',
  //   name: 'Ashmead Barn',
  //   category: 'Software',
  //   subCategory: 'mobile',
  //   description: 'A modular software platform for managing modern construction workflows, with bespoke dashboards and collaborative tools.',
  //   tags: ['PROJECT TRACKING', 'CUSTOM WORKFLOWS', 'CLIENT PORTAL'],
  //   icon: 'monitor',
  //   image: '/projects/ashmead.jpg',
  // },
  // {
  //   slug: 'sea-breeze',
  //   name: 'Sea Breeze',
  //   category: 'Software',
  //   subCategory: 'web',
  //   description: 'A responsive web app for dynamic lighting and environment control across residential and commercial properties.',
  //   tags: ['REAL-TIME ANALYTICS', 'SMART UI', 'API INTEGRATION'],
  //   icon: 'globe',
  //   image: '/projects/seabreeze.jpg',
  // },
  // {
  //   slug: 'rusty-house',
  //   name: 'Rusty House',
  //   category: 'Software',
  //   subCategory: 'desktop',
  //   description: 'An engineering dashboard that visualizes custom glazing performance data and automates maintenance workflows.',
  //   tags: ['DATA VISUALIZATION', 'AUTOMATION', 'SAFETY METRICS'],
  //   icon: 'fileText',
  //   image: '/projects/rusty.jpg',
  // },
  // {
  //   slug: 'kensington',
  //   name: 'Kensington',
  //   category: 'Software',
  //   subCategory: 'iot',
  //   description: 'A high-end client experience platform for specification, approvals, and custom fabrication tracking.',
  //   tags: ['CLIENT ONBOARDING', 'DOCUMENT MANAGEMENT', 'REAL-TIME UPDATES'],
  //   icon: 'layers',
  //   image: '/projects/kensington.jpg',
  // },
]

export const uiuxProjects: Project[] = [
  {
    slug: 'pizza-app',
    name: 'Pizza App',
    category: 'UI/UX',
    description: 'A mouth-watering mobile ordering experience that turns pizza customization into a fast, playful, and frictionless journey from craving to checkout.',
    tags: ['UI/UX DESIGN', 'MOBILE APP', 'PROTOTYPING'],
    image: 'https://res.cloudinary.com/ddtzd3o9n/image/upload/v1785075688/pizza_oazrkp.png',
    sections: [
      { type: 'problem',  body: 'Ordering pizza online often meant navigating cluttered menus, confusing customization options, and lengthy checkout forms. Customers abandoned orders midway due to unclear pricing, slow flows, and a lack of visual feedback about what they were actually building.' },
      { type: 'solution', body: 'Slice Order Flow reimagines mobile pizza ordering around speed and delight. A visual builder lets users assemble their pie tap-by-tap with live pricing, while a streamlined single-screen checkout removes friction. Playful micro-interactions keep the experience appetizing from first tap to confirmation.' },
      { type: 'designApproach', body: 'We mapped the full craving-to-checkout journey, prototyping each interaction to minimize taps and cognitive load. Real-time visual feedback shows the pizza taking shape as choices are made, and progressive disclosure keeps advanced options out of the way until needed.', image: 'https://res.cloudinary.com/ddtzd3o9n/image/upload/v1785077265/pizzaonboarding_jc0a12.png' },
      { type: 'screen', name: 'Pizza Builder', description: 'An interactive, visual customization screen where users add crusts, sauces, and toppings with instant preview and live price updates. Smart defaults and popular combos help first-time users decide quickly.', image: 'https://res.cloudinary.com/ddtzd3o9n/image/upload/v1785077266/pizzaui_lcni4c.png' },
      { type: 'screen', name: 'Express Checkout', description: 'A single-screen checkout with saved addresses, one-tap payment, and clear delivery-time estimates. Reassuring confirmation states and order tracking keep customers informed after they hit order.', image: 'https://res.cloudinary.com/ddtzd3o9n/image/upload/v1785077265/pizzashop_tpqbia.png' },
      { type: 'result',   body: 'A complete, clickable prototype of the ordering journey, from onboarding through the visual builder to checkout. A pizza can be built and ordered in a handful of taps, the price is visible at every step, and the checkout fits on a single screen, tackling the confusing menus and long forms that cause people to abandon orders.' },
    ]
  },
]

// The interactive Room scene. It's rendered directly by AnimationProjectsList as <RoomScene />
// rather than as a card, so it lives outside `animationProjects` — otherwise it would show up
// twice, once as the live canvas and once as a static card beside it.
export const roomProject: Project = {
  slug: 'room',
  name: 'The Room',
  category: 'Interactive 3D Web Experiment',
  description: 'A technical showcase: an explorable real-time interior modelled in Blender and rendered in the browser with React Three Fiber and Three.js. Drag to orbit, scroll to zoom.',
  tags: ['BLENDER', 'REACT THREE FIBER', 'REAL-TIME 3D'],
  image: 'https://res.cloudinary.com/ddtzd3o9n/image/upload/v1785258073/roompic_imlivb.png',
}

// Only the Room scene ships for now, and it isn't listed here (see `roomProject` above), so this
// array holds just the supporting cards beside it. Placeholders kept for reference.
export const animationProjects: Project[] = [
  // {
  //   slug: 'liquid-motion',
  //   name: 'Liquid Motion',
  //   category: '3D Animation',
  //   description: 'A cinematic 3D animation piece with fluid motion and architectural storytelling for brand reveal sequences.',
  //   tags: ['3D RENDER', 'CINEMATIC LIGHTING', 'MOTION GRAPHICS'],
  //   image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
  // },
  // {
  //   slug: 'horizon-render',
  //   name: 'Horizon Render',
  //   category: '3D Animation',
  //   description: 'A stylized animation study exploring volumetric lighting, reflective surfaces, and spatial camera moves.',
  //   tags: ['VOLUMETRICS', '3D ENVIRONMENT', 'CAMERA ANIMATION'],
  //   image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
  // },
]

// Every live project, across all categories. This is the pool the home page list and the
// projects-page header draw their featured picks from.
export const projects: Project[] = [
  ...softwareProjects,
  ...uiuxProjects,
  ...animationProjects,
  // The Room (3D experiment) is hidden: it does not speak to client work. Uncomment to restore
  // it, along with the Interactive 3D tab in components/projects/ProjectsTabbar.tsx.
  // roomProject,
]

/**
 * Every project that gets its own `/case/[slug]` page — currently all of them, across all three
 * categories.
 *
 * This is the only way the software and 3D work reaches Google. The /projects page renders one
 * tab at a time from client state, so anything outside the default ("software") tab never appears
 * in the server-rendered HTML: Room and Pizza App were invisible to crawlers on that page. A
 * dedicated route per project sidesteps the tabs entirely.
 *
 * Deliberately a named alias of `projects` so the route, the sitemap, and `getProjectHref` can
 * never disagree about which case pages exist.
 */
export const caseStudyProjects: Project[] = projects

/**
 * Where a project row/card should navigate to, in order of preference:
 *   1. its case-study page — every project in `caseStudyProjects` has one
 *      (see `generateStaticParams` in src/app/case/[slug]/page.tsx)
 *   2. otherwise the live project itself — Play Store, site, or repo — in a new tab
 *   3. otherwise the projects index, so the link is never dead
 *
 * Preferring the internal case page over the external link is intentional: it keeps the crawl on
 * the site and gives each case page an inbound internal link, without which the page is orphaned
 * and a sitemap entry alone is a weak discovery signal. The outbound Play Store / site / repo link
 * still appears on the case page itself, via `getProjectLink`.
 */
export function getProjectHref(project: Project): { href: string; external: boolean } {
    if (caseStudyProjects.some((p) => p.slug === project.slug)) {
        return { href: `/case/${project.slug}`, external: false }
    }

    const live = project.website ?? project.playstore ?? project.sourceCode
    if (live) return { href: live, external: true }

    return { href: '/projects', external: false }
}

// Fisher–Yates. Returns a new array so the source stays untouched.
export function shuffle<T>(items: readonly T[]): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

// Superseded — the home list and the projects-page header now draw random picks from `projects`
// instead. Nothing imports this. Note the image paths below point at files that have since been
// deleted from public/projects/, so restore artwork before re-enabling any of it.
// export const featureProjects: Project[] = [
//   {
//     slug: 'sea-breeze',
//     name: 'Sea Breeze',
//     category: 'Residential',
//     description: 'Coastal home featuring structural glazing systems designed to maximize ocean views while providing exceptional durability.',
//     tags: ['FLUID X VERTICAL (STRUCTURAL GLAZING)', 'FLUID X SLIDING DOOR', 'FLUID WINDOW'],
//     image: '/projects/seabreeze.jpg',
//   },
//   {
//     slug: 'ashmead-barn',
//     name: 'Ashmead Barn',
//     category: 'Residential',
//     description: 'A stunning residential conversion featuring bespoke fluid glass systems, combining modern aesthetics with period architecture.',
//     tags: ['FLUID SLIDING DOOR', 'FLUID GLASS BALUSTRADE', 'FLUID X PIVOT DOOR', 'FLUID WINDOW'],
//     image: '/projects/ashmead.jpg',
//   },
//   {
//     slug: 'kensington',
//     name: 'Kensington',
//     category: 'Commercial',
//     description: 'Premium commercial development featuring high-performance glass box systems for a striking architectural presence.',
//     tags: ['FLUID X SLIDING DOOR', 'FLUID GLASS BOX'],
//     image: '/projects/kensington.jpg',
//   },
// ]
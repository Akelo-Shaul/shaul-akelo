import type { Metadata } from 'next'

// projects/page.tsx is a client component ('use client' — it owns the tab state), and a client
// component cannot export `metadata`. This server layout carries the metadata for the segment.
export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Selected work by Shaul Akelo — shipped web and mobile software and UI/UX case studies, with live links.', // was: ...UI/UX case studies, and interactive 3D web experiments, with live links and Play Store listings.
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    type: 'website',
    url: '/projects',
    title: 'Projects — Shaul Akelo',
    description:
      'Selected work by Shaul Akelo — shipped web and mobile software and UI/UX case studies, with live links.', // was: ...UI/UX case studies, and interactive 3D web experiments, with live links and Play Store listings.
  },
}

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children
}

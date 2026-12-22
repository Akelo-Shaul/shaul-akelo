'use client'

import FeatureProjects from "@/components/projects/FeatureProjects";
import FilterSection, { PlatformOption } from "@/components/projects/FilterSection";
import ProjectsTabbar from "@/components/projects/ProjectsTabbar";
import { useMemo, useState } from "react";
import { animationProjects, uiuxProjects, softwareProjects, Project, SoftwareSubCategory } from "@/data/projects";
import SWProjectsList from "@/components/projects/sw/SWProjectsList";
import UIUXProjectsList from "@/components/projects/uiux/UIUXProjectsList";
import AnimationProjectsList from "@/components/projects/3d&anim/3dfiles/AnimationProjectsList";

type ProjectTab = "software" | "uiux" | "animation"

const PROJECTS_BY_TAB: Record<ProjectTab, Project[]> = {
    software: softwareProjects,
    uiux: uiuxProjects,
    animation: animationProjects,
}

const PLATFORM_LABELS: Record<SoftwareSubCategory, string> = {
    mobile: 'Mobile',
    web: 'Web',
    desktop: 'Desktop',
    iot: 'IoT',
}

/** Everything a search can match: name, description, category, platform and tags. */
const searchText = (project: Project) =>
    [project.name, project.description, project.category, project.subCategory ?? '', ...project.tags]
        .join(' ')
        .toLowerCase()

/** Fisher–Yates shuffle of the slugs; returns a new array. */
function shuffledSlugs(projects: Project[]): string[] {
    const slugs = projects.map((p) => p.slug)
    for (let i = slugs.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[slugs[i], slugs[j]] = [slugs[j], slugs[i]]
    }
    return slugs
}

export default function Projects() {

    const [selectedTab, setSelectedTab] = useState<ProjectTab>('software')
    const [query, setQuery] = useState('')
    const [platform, setPlatform] = useState('')
    // Slug order after "Randomize"; null keeps the order from src/data/projects.ts.
    const [order, setOrder] = useState<string[] | null>(null)

    const tabProjects = PROJECTS_BY_TAB[selectedTab]

    // Platforms that actually occur in this tab, in a fixed order.
    const platformOptions: PlatformOption[] = useMemo(() => {
        const present = new Set(tabProjects.map((p) => p.subCategory).filter(Boolean))
        return (Object.keys(PLATFORM_LABELS) as SoftwareSubCategory[])
            .filter((key) => present.has(key))
            .map((key) => ({ value: key, label: PLATFORM_LABELS[key] }))
    }, [tabProjects])

    const visibleProjects = useMemo(() => {
        const terms = query.toLowerCase().split(/\s+/).filter(Boolean)
        const matches = tabProjects.filter((project) => {
            if (platform && project.subCategory !== platform) return false
            const text = searchText(project)
            return terms.every((term) => text.includes(term))
        })
        if (!order) return matches
        const rank = new Map(order.map((slug, i) => [slug, i]))
        return [...matches].sort((a, b) => (rank.get(a.slug) ?? 0) - (rank.get(b.slug) ?? 0))
    }, [tabProjects, query, platform, order])

    // The platform list and shuffle are per tab; the search text carries over.
    const changeTab = (tab: ProjectTab) => {
        setSelectedTab(tab)
        setPlatform('')
        setOrder(null)
    }

    // With only a few projects a shuffle often lands on the current order, which looks like the
    // button did nothing, so reshuffle (a few tries) until the visible order changes.
    const randomize = () => {
        const current = visibleProjects.map((p) => p.slug).join()
        let next = shuffledSlugs(tabProjects)
        for (let tries = 0; tries < 10 && tabProjects.length > 1; tries++) {
            const rank = new Map(next.map((slug, i) => [slug, i]))
            const shown = visibleProjects.map((p) => p.slug).sort((a, b) => (rank.get(a) ?? 0) - (rank.get(b) ?? 0))
            if (shown.join() !== current || visibleProjects.length < 2) break
            next = shuffledSlugs(tabProjects)
        }
        setOrder(next)
    }

    const clearFilters = () => {
        setQuery('')
        setPlatform('')
    }

    const listComponents = {
        software: <SWProjectsList projects={visibleProjects} />,
        uiux: <UIUXProjectsList projects={visibleProjects} />,
        animation: <AnimationProjectsList projects={visibleProjects} />
    }

    // The 3D tab always shows its live scene, so only the other tabs need an empty state.
    const showEmpty = visibleProjects.length === 0 && selectedTab !== 'animation'

    return (
        <div className="w-full flex flex-col relative bg-gray-700">
            {/* This page's visible header is a rotating featured-project carousel, so there is no
                fixed headline to mark up. A screen-reader-only h1 gives the page a stable topic for
                assistive tech and for search engines, without altering the design. It states what
                the page actually contains — not hidden keyword text. */}
            {/* Was: Projects — software development, UI/UX design, and interactive 3D work by Shaul Akelo */}
            <h1 className="sr-only">Projects — software development and UI/UX design by Shaul Akelo</h1>
            <FeatureProjects />
            <ProjectsTabbar selectedTab={selectedTab} onChangeTab={changeTab} />
            <FilterSection
                total={tabProjects.length}
                query={query}
                onQueryChange={setQuery}
                platform={platform}
                onPlatformChange={setPlatform}
                platformOptions={platformOptions}
                onRandomize={randomize}
            />
            {showEmpty ? (
                <section className="p-8" aria-live="polite">
                    <p className="md:text-lg">No projects match your search.</p>
                    <button type="button" onClick={clearFilters} className="mt-3 underline underline-offset-4 hover:text-gray-300">
                        Clear search and filter
                    </button>
                </section>
            ) : (
                listComponents[selectedTab]
            )}
        </div>
    )
}
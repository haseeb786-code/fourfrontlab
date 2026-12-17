'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import LiveWorkCard from '@/components/LiveWorkCard'
import { normalizeWork } from '@/lib/work-presentation'
import { Search, ArrowRight } from 'lucide-react'

interface ProjectItem {
  id: string
  title: string
  slug: string
  client: string
  industry: string
  overview: string
  coverImage: string
  liveUrl?: string | null
  results?: string | Record<string, string>
  techStack?: string | string[]
  category: {
    name: string
    slug: string
  }
}

const filterTabs = [
  { id: 'all', label: 'All Work' },
  { id: 'live', label: 'Live Websites' },
  { id: 'stores', label: 'Online Stores & Showrooms' },
  { id: 'apps', label: 'Web Apps & Portals' },
  { id: 'automation', label: 'Business & Lead Tools' },
] as const

type FilterId = (typeof filterTabs)[number]['id']

export default function PortfolioIndex({
  projects,
}: {
  projects: ProjectItem[]
  categories?: { name: string; slug: string }[]
}) {
  const [selectedFilter, setSelectedFilter] = useState<FilterId>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredProjects = projects.filter((raw) => {
    const work = normalizeWork(raw)

    const matchesFilter =
      selectedFilter === 'all' ||
      (selectedFilter === 'live' && work.isLiveSite) ||
      work.filterGroup === selectedFilter

    const q = searchQuery.toLowerCase().trim()
    const matchesQuery =
      !q ||
      work.title.toLowerCase().includes(q) ||
      work.industry.toLowerCase().includes(q) ||
      work.overview.toLowerCase().includes(q) ||
      work.highlights.some((h) => h.toLowerCase().includes(q))

    return matchesFilter && matchesQuery
  })

  return (
    <>
      <Navbar />

      <main className="flex-1 pt-28 sm:pt-32 pb-20 bg-[var(--dm-bg)] text-[var(--dm-text)] transition-colors duration-300">
        {/* Header */}
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 mb-10 sm:mb-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--dm-accent)] mb-3">
            Portfolio &amp; Examples
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl tracking-tight mb-4">
            Websites and tools built for real businesses
          </h1>
          <p className="text-base sm:text-lg text-[var(--dm-text-muted)] max-w-2xl leading-relaxed">
            Visit live client websites we have launched, or browse sample projects showing how we help stores, clinics, and service teams save time and win customers.
          </p>
        </div>

        {/* Simple Filter & Search Bar */}
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 mb-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[var(--dm-border)]">
            <div className="flex flex-wrap items-center gap-2">
              {filterTabs.map((tab) => {
                const active = selectedFilter === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedFilter(tab.id)}
                    className={`min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                      active
                        ? 'bg-[#a9c8eb] text-[#141910] border border-[#a9c8eb]'
                        : 'bg-[var(--dm-surface)] text-[var(--dm-text-muted)] hover:text-[var(--dm-text)] border border-[var(--dm-border)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                aria-hidden
                className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--dm-text-muted)]"
              />
              <input
                type="search"
                aria-label="Search projects"
                placeholder="Search stores, booking, leads..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full min-h-[44px] pl-10 pr-4 py-2.5 rounded-full bg-[var(--dm-surface)] border border-[var(--dm-border)] text-[var(--dm-text)] placeholder:text-[var(--dm-text-muted)] text-sm focus:outline-none focus:border-[var(--dm-accent)] transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Uniform Work Grid */}
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          {filteredProjects.length === 0 ? (
            <div className="text-center py-16 px-6 bg-[var(--dm-surface)] rounded-2xl border border-[var(--dm-border)]">
              <p className="text-base text-[var(--dm-text-muted)]">
                No projects matched your search.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedFilter('all')
                  setSearchQuery('')
                }}
                className="mt-4 min-h-[44px] px-5 py-2.5 rounded-full text-sm font-semibold bg-[#a9c8eb] text-[#141910]"
              >
                Show all projects
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredProjects.map((proj) => (
                <LiveWorkCard key={proj.slug} project={proj} />
              ))}
            </div>
          )}

          {/* Friendly Non-Tech CTA Banner */}
          <div className="mt-16 rounded-2xl border border-[var(--dm-border)] bg-[var(--dm-surface)] p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                Have something similar in mind for your business?
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[var(--dm-text-muted)] leading-relaxed">
                You don&apos;t need a technical spec. Tell us what your business sells or which daily tasks slow your team down, and we&apos;ll suggest a practical plan.
              </p>
            </div>
            <Link
              href="/contact"
              prefetch={false}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#a9c8eb] text-[#141910] px-6 py-3 text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <span>Discuss your project</span>
              <ArrowRight aria-hidden size={17} />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}

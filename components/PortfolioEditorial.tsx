'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import LiveWorkCard from './LiveWorkCard'

type CmsProject = Pick<
  import('@prisma/client').Project,
  'title' | 'slug' | 'client' | 'industry' | 'coverImage' | 'liveUrl' | 'overview' | 'createdAt'
>

export default function PortfolioEditorial({ projects }: { projects: CmsProject[] }) {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative z-10 w-full py-20 sm:py-28 px-5 sm:px-10 border-b border-[var(--dm-border)] bg-[var(--dm-bg)] text-[var(--dm-text)] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--dm-accent)] mb-3">
              Selected Work
            </p>
            <h2
              id="work-heading"
              className="font-editorial text-4xl sm:text-6xl tracking-tight leading-[1.08]"
            >
              A closer look at our work
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[var(--dm-text-muted)] leading-relaxed">
              Visit live websites we have launched for clients, or explore sample online stores and business dashboards showing how we solve everyday workflow problems.
            </p>
          </div>

          <Link
            href="/portfolio"
            prefetch={false}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-[var(--dm-border)] bg-[var(--dm-surface)] px-5 py-2.5 text-sm font-semibold hover:border-[var(--dm-accent)] transition-colors self-start md:self-auto"
          >
            <span>View all projects</span>
            <ArrowRight aria-hidden size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-9">
          {projects.map((project) => (
            <LiveWorkCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

'use client'

import LiveWorkCard, { hasLivePreview } from './LiveWorkCard'
import React, { useState } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { 
  Search, 
  ExternalLink, 
  ArrowRight, 
  Sparkles, 
  Filter,
  CheckCircle2
} from 'lucide-react'

interface ProjectItem {
  id: string
  title: string
  slug: string
  client: string
  industry: string
  overview: string
  coverImage: string
  liveUrl?: string | null
  results: string | Record<string, string>
  techStack: string | string[]
  category: {
    name: string
    slug: string
  }
}

export default function PortfolioIndex({ projects, categories }: {
  projects: ProjectItem[]
  categories: { name: string; slug: string }[]
}) {
  const categoriesList = [{ name: 'All Work', slug: 'all' }, ...categories]
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  // Filtered projects
  const filteredProjects = projects.filter((p) => {
    const matchesCat =
      selectedCategory === 'all' ||
      p.category?.slug === selectedCategory ||
      (selectedCategory === 'websites' && p.category?.slug === 'websites')

    const q = searchQuery.toLowerCase().trim()
    const matchesQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.client.toLowerCase().includes(q) ||
      p.industry.toLowerCase().includes(q) ||
      p.overview.toLowerCase().includes(q)

    return matchesCat && matchesQuery
  })

  return (
    <>
      <Navbar />

      <main className="flex-1 pt-32 pb-24 bg-[#07090e]">
        {/* Header Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20 mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Portfolio</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mb-6">
            Selected <span className="text-gradient-cyan">projects</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Visit our live sites or explore concept projects across different industries.
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-white/10">
            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              {categoriesList.map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`min-h-[44px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    selectedCategory === cat.slug
                      ? 'bg-brand-cyan text-black shadow-glow-cyan'
                      : 'bg-[#0d121c] text-slate-400 hover:text-white border border-white/10'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search by project or industry"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0d121c] border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-brand-cyan transition-all"
              />
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProjects.length === 0 ? (
            <div className="text-center py-20 bg-[#0b0f19] rounded-3xl border border-white/5">
              <p className="text-base text-slate-400">No projects match this filter.</p>
              <button
                onClick={() => {
                  setSelectedCategory('all')
                  setSearchQuery('')
                }}
                className="mt-4 px-4 py-2 rounded-xl text-xs font-semibold bg-brand-cyan text-black"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((proj) => {
                if (hasLivePreview(proj)) return <LiveWorkCard key={proj.slug} project={proj} />
                let parsedResults: Record<string, string> = {}
                try {
                  parsedResults = typeof proj.results === 'string' ? JSON.parse(proj.results) : proj.results
                } catch (e) {}

                let parsedTech: string[] = []
                try {
                  parsedTech = typeof proj.techStack === 'string' ? JSON.parse(proj.techStack) : proj.techStack
                } catch (e) {}

                return (
                  <div
                    key={proj.slug}
                    className="group rounded-3xl bg-[#0b0f19] border border-white/10 hover:border-brand-cyan/40 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/10 flex flex-col justify-between"
                  >
                    <div>
                      {/* Image Preview Banner */}
                      <div className="relative h-56 bg-gradient-to-tr from-[#0a101d] via-[#101b2f] to-[#15233e] flex items-center justify-center p-6 border-b border-white/5 overflow-hidden">
                        <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>
                        <div className="relative z-10 text-center">
                          <span className="text-xs font-mono uppercase tracking-widest text-brand-cyan block mb-1">
                            {proj.industry}
                          </span>
                          <span className="text-xl font-bold text-white group-hover:text-brand-cyan transition-colors">
                            {proj.client}
                          </span>
                        </div>
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="absolute top-3 right-3 min-h-[44px] min-w-[44px] flex items-center justify-center p-2.5 rounded-xl bg-black/60 backdrop-blur-md text-slate-300 hover:text-brand-cyan border border-white/10 transition-colors"
                            aria-label="View live deployment"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>

                      {/* Content Body */}
                      <div className="p-6">
                        <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-1">
                          {proj.category?.name || 'Case Study'}
                        </span>
                        <h2 className="text-xl font-bold text-white mb-3 group-hover:text-brand-cyan transition-colors">
                          {proj.title}
                        </h2>
                        <p className="text-sm text-slate-400 line-clamp-3 leading-relaxed mb-6">
                          {proj.overview}
                        </p>

                        {/* Results Strip */}
                        {Object.entries(parsedResults).length > 0 && (
                          <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 mb-6 space-y-1.5">
                            <p className="text-xs text-slate-400 mb-2">Illustrative figures</p>
                            {Object.entries(parsedResults).slice(0, 2).map(([k, v]) => (
                              <div key={k} className="flex items-center justify-between text-xs">
                                <span className="text-slate-400">{k}:</span>
                                <span className="font-bold text-brand-cyan font-mono">{v}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Tech Badges */}
                        <div className="flex flex-wrap gap-1.5 mb-2">
                          {parsedTech.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#090d15] text-slate-300 border border-white/5"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="p-6 pt-0">
                      <a
                        href={`/portfolio/${proj.slug}`}
                        className="inline-flex items-center justify-between w-full min-h-[44px] py-3 px-4 rounded-xl text-xs font-bold bg-white/5 hover:bg-brand-cyan hover:text-black text-slate-200 border border-white/10 transition-all"
                      >
                        <span>View project</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  )
}

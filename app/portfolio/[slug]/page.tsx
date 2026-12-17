import React, { cache } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import InquiryForm from '@/components/InquiryForm'
import { prisma } from '@/lib/prisma'
import { getCurrentAdmin } from '@/lib/auth'
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react'
import type { Metadata } from 'next'
import { BreadcrumbJsonLd } from '@/components/JsonLd'
import { fallbackCaseStudies } from '@/lib/fallback-case-studies'
import { normalizeWork } from '@/lib/work-presentation'

export const dynamic = 'force-dynamic'

const getProject = cache(async (slug: string) => {
  let project = fallbackCaseStudies[slug] || null
  try {
    const dbProj = await prisma.project.findUnique({
      where: { slug },
      include: { category: true },
    })
    if (dbProj) {
      if (!dbProj.published && !(await getCurrentAdmin())) return null
      project = dbProj
    }
  } catch {}
  return project
})

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const raw = await getProject(slug)

  if (!raw) return { title: 'Project Overview | Four Front Lab' }
  const work = normalizeWork({ ...raw, slug })

  return {
    title: `${work.title} | Four Front Lab`,
    description: work.overview.slice(0, 155),
    robots: raw.published === false ? { index: false, follow: false } : undefined,
    alternates: {
      canonical: `https://fourfrontlab.tech/portfolio/${slug}`,
    },
    openGraph: {
      title: `${work.title} | Four Front Lab`,
      description: work.overview.slice(0, 155),
      url: `https://fourfrontlab.tech/portfolio/${slug}`,
      images: [{ url: work.coverImage || '/four-front-lab-workstation.jpg', alt: work.title }],
    },
  }
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const raw = await getProject(slug)

  if (!raw) {
    notFound()
  }

  const work = normalizeWork({ ...raw, slug })

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Portfolio', url: '/portfolio' },
          { name: work.title, url: `/portfolio/${slug}` },
        ]}
      />
      <Navbar />

      <main className="flex-1 pt-28 sm:pt-32 pb-24 bg-[var(--dm-bg)] text-[var(--dm-text)] transition-colors duration-300">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 mb-8">
          <Link
            href="/portfolio"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[var(--dm-text-muted)] hover:text-[var(--dm-text)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to all projects</span>
          </Link>
        </div>

        {/* Project Summary Header */}
        <section className="max-w-5xl mx-auto px-5 sm:px-8 mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
                work.isLiveSite
                  ? 'bg-[#a9c8eb] text-[#141910]'
                  : 'bg-[var(--dm-surface)] text-[var(--dm-text-muted)] border border-[var(--dm-border)]'
              }`}
            >
              {work.isLiveSite ? 'Live client website' : 'Sample concept project'}
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--dm-accent)]">
              {work.industry}
            </span>
          </div>

          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl tracking-tight mb-5">
            {work.title}
          </h1>

          <p className="text-base sm:text-xl text-[var(--dm-text-muted)] leading-relaxed max-w-3xl mb-7">
            {work.overview}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            {work.isLiveSite && work.liveUrl && (
              <a
                href={work.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#a9c8eb] text-[#141910] px-6 py-3 text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                <span>Visit live website ({work.liveHost})</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
            <a
              href="#inquiry"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[var(--dm-border)] bg-[var(--dm-surface)] px-6 py-3 text-sm font-semibold hover:border-[var(--dm-accent)] transition-colors"
            >
              Get a similar project
            </a>
          </div>
        </section>

        {/* Full Clear Screenshot Preview */}
        <section className="max-w-5xl mx-auto px-5 sm:px-8 mb-14">
          <div className="rounded-2xl overflow-hidden border border-[var(--dm-border)] bg-[var(--dm-surface)] shadow-lg">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--dm-border)] bg-[var(--dm-bg)]/80 text-xs text-[var(--dm-text-muted)] font-mono">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#365e84] dark:bg-[#a9c8eb]" />
              </div>
              <span>{work.isLiveSite ? work.liveHost : work.client}</span>
              <span className="w-10" />
            </div>

            {work.isLiveSite && work.liveUrl ? (
              <a href={work.liveUrl} target="_blank" rel="noopener noreferrer" className="block">
                <Image
                  src={work.coverImage}
                  width={1440}
                  height={900}
                  priority
                  alt={`${work.title} preview`}
                  sizes="(max-width: 1024px) 95vw, 980px"
                  className="w-full h-auto"
                />
              </a>
            ) : (
              <Image
                src={work.coverImage}
                width={1440}
                height={900}
                priority
                alt={`${work.title} preview`}
                sizes="(max-width: 1024px) 95vw, 980px"
                className="w-full h-auto"
              />
            )}
          </div>
        </section>

        {/* Plain-English Breakdown */}
        <section className="max-w-5xl mx-auto px-5 sm:px-8 mb-20">
          {work.isLiveSite && (slug === 'reflection-elite' || slug === 'traceclient') && (
            <div className="mb-10 flex flex-col sm:flex-row gap-8 items-center">
              <Image src={'/images/' + slug + '-mobile.webp'} width={585} height={1266} alt={work.title + ' mobile homepage'} className="w-48 rounded-3xl border-4 border-[#262727] shadow-xl" />
              <div className="max-w-md">
                <h2 className="font-editorial text-4xl mb-4">Try it on your phone</h2>
                <p>{slug === 'traceclient' ? 'Choose a city and business type, then try a sample search to see how the results are organized.' : 'Browse the mirror collections and open a design to check the available dimensions and room photography.'}</p>
                <a className="inline-block mt-6 underline underline-offset-4" href="#inquiry">{slug === 'traceclient' ? 'Get a similar web app' : 'Get a similar website'}</a>
              </div>
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="p-7 sm:p-8 rounded-2xl bg-[var(--dm-surface)] border border-[var(--dm-border)]">
              <h2 className="text-xl font-semibold mb-3">What the business needed</h2>
              <p className="text-sm sm:text-base text-[var(--dm-text-muted)] leading-relaxed">
                {work.problem}
              </p>
            </div>

            <div className="p-7 sm:p-8 rounded-2xl bg-[var(--dm-surface)] border border-[var(--dm-border)]">
              <h2 className="text-xl font-semibold mb-3">How we solved it</h2>
              <p className="text-sm sm:text-base text-[var(--dm-text-muted)] leading-relaxed">
                {work.solution}
              </p>
            </div>
          </div>

          <div className="p-7 sm:p-8 rounded-2xl bg-[var(--dm-surface)] border border-[var(--dm-border)]">
            <h2 className="text-xl font-semibold mb-4">What&apos;s included</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {work.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 p-4 rounded-xl bg-[var(--dm-bg)] border border-[var(--dm-border)] text-sm leading-snug"
                >
                  <Check aria-hidden className="w-4 h-4 text-[var(--dm-accent)] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Project Inquiry Section */}
        <section id="inquiry" className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-[#0b0f19] border border-white/10 shadow-2xl text-white">
            <div className="text-center max-w-xl mx-auto mb-8">
              <span className="text-xs font-mono text-brand-cyan uppercase tracking-wider block mb-2 font-semibold">
                Get in touch
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
                Want something similar for your business?
              </h2>
              <p className="text-xs sm:text-sm text-slate-400">
                Tell us what you sell or what workflow you want to simplify, and we&apos;ll reply with clear next steps.
              </p>
            </div>

            <InquiryForm initialService={"Similar to " + work.title} />
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

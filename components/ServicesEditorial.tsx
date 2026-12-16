'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import VariantDesk from './VariantDesk'

const offerings = [
  ['website-development', 'Websites', 'Help visitors find your services, book a call or request a quote.'],
  ['business-automation', 'Workflow automation', 'Move orders and inquiries between tools without copying the same details twice.'],
  ['custom-software', 'Custom software', 'Give your team and clients one place to track requests, documents and approvals.'],
  ['ai-solutions', 'AI tools', 'Search your documents, summarize requests and draft replies for review.'],
  ['digital-marketing', 'Digital marketing', 'Find out which campaigns bring in customers and where visitors drop off.'],
] as const

function ServiceIllustration({ slug, reduceMotion }: { slug: string; reduceMotion: boolean | null }) {
  if (slug === 'website-development') {
    return (
      <div className="mb-4 h-16 rounded-xl border border-[var(--dm-border)] bg-[var(--dm-bg)] p-2.5 flex flex-col justify-between overflow-hidden" aria-hidden="true">
        <div className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--dm-accent)]" />
          <span className="h-1.5 w-12 rounded-full bg-[var(--dm-border-strong)] opacity-30" />
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          <motion.div
            className="col-span-2 h-6 rounded bg-[var(--dm-accent)]/20 border border-[var(--dm-accent)]/40"
            animate={reduceMotion ? undefined : { opacity: [0.65, 1, 0.65] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="h-6 rounded bg-[var(--dm-border)]/60" />
        </div>
      </div>
    )
  }

  if (slug === 'business-automation') {
    return (
      <div className="mb-4 h-16 rounded-xl border border-[var(--dm-border)] bg-[var(--dm-bg)] px-3 flex items-center justify-between overflow-hidden" aria-hidden="true">
        <span className="px-2 py-1 rounded bg-[var(--dm-surface)] border border-[var(--dm-border)] font-mono text-[9px]">FORM</span>
        <div className="relative flex-1 mx-2 h-[2px] bg-[var(--dm-border)]">
          {!reduceMotion && (
            <motion.span
              className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[var(--dm-accent)]"
              animate={{ left: ['0%', '90%', '0%'] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
        </div>
        <span className="px-2 py-1 rounded bg-[var(--dm-accent)]/20 border border-[var(--dm-accent)]/40 font-mono text-[9px]">CRM</span>
      </div>
    )
  }

  if (slug === 'custom-software') {
    return (
      <div className="mb-4 h-16 rounded-xl border border-[var(--dm-border)] bg-[var(--dm-bg)] p-2.5 flex flex-col justify-center gap-1.5 overflow-hidden" aria-hidden="true">
        {[72, 90, 56].map((w, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-sm bg-[var(--dm-accent)]/70 shrink-0" />
            <motion.div
              className="h-1.5 rounded-full bg-[var(--dm-text-muted)]/35"
              style={{ width: `${w}%` }}
              animate={reduceMotion ? undefined : { scaleX: [0.92, 1, 0.92] }}
              transition={{ duration: 2.2, delay: i * 0.25, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
        ))}
      </div>
    )
  }

  if (slug === 'ai-solutions') {
    return (
      <div className="mb-4 h-16 rounded-xl border border-[var(--dm-border)] bg-[var(--dm-bg)] p-2.5 flex flex-col justify-between overflow-hidden" aria-hidden="true">
        <div className="flex items-center justify-between font-mono text-[9px] text-[var(--dm-text-muted)]">
          <span>DOCS // RAG</span>
          <span className="text-[var(--dm-accent)]">READY</span>
        </div>
        <div className="space-y-1.5">
          <motion.div
            className="h-1.5 w-4/5 rounded-full bg-[var(--dm-accent)]/50"
            animate={reduceMotion ? undefined : { opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2.0, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="h-1.5 w-3/5 rounded-full bg-[var(--dm-text-muted)]/30" />
        </div>
      </div>
    )
  }

  return (
    <div className="mb-4 h-16 rounded-xl border border-[var(--dm-border)] bg-[var(--dm-bg)] px-3 pb-2 pt-3 flex items-end gap-2 overflow-hidden" aria-hidden="true">
      {[35, 55, 48, 78, 95].map((h, i) => (
        <motion.div
          key={i}
          className={`flex-1 rounded-t ${i === 4 ? 'bg-[var(--dm-accent)]' : 'bg-[var(--dm-text-muted)]/30'}`}
          style={{ height: `${h}%` }}
          animate={reduceMotion ? undefined : { scaleY: [0.85, 1, 0.85] }}
          transition={{ duration: 2.4, delay: i * 0.15, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}

export default function ServicesEditorial() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="services" aria-labelledby="services-heading" className="relative z-10 scroll-mt-20 mx-auto max-w-7xl px-5 sm:px-10 py-14 md:py-24">
      <h2 id="services-heading" className="font-editorial text-5xl md:text-7xl mb-8 tracking-tight">How we can help</h2>
      <VariantDesk />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
        {offerings.map(([slug, title, description]) => (
          <Link
            key={slug}
            href={`/services/${slug}`}
            prefetch={false}
            className="group p-6 rounded-2xl border border-[var(--dm-border)] bg-[var(--dm-surface)] hover:border-[var(--dm-accent)] hover:-translate-y-1 transition-all duration-300 focus-visible:outline-offset-4"
          >
            <ServiceIllustration slug={slug} reduceMotion={reduceMotion} />
            <h3 className="flex items-center justify-between gap-3 text-xl font-semibold">
              {title}
              <ArrowUpRight size={20} aria-hidden className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </h3>
            <p className="mt-3 leading-relaxed opacity-80">{description}</p>
          </Link>
        ))}
        <Link
          href="/contact"
          prefetch={false}
          className="flex items-center justify-between rounded-2xl p-6 text-xl font-semibold bg-[var(--dm-card-bg)] border border-[var(--dm-border)] hover:border-[var(--dm-accent)] hover:-translate-y-1 transition-all duration-300"
        >
          Discuss your project <ArrowUpRight size={20} aria-hidden />
        </Link>
      </div>
    </section>
  )
}

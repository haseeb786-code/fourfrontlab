'use client'

import Image from 'next/image'
import { Star } from 'lucide-react'
import type { Testimonial } from '@prisma/client'

type ClientTestimonial = Pick<Testimonial,
  'id' | 'clientName' | 'clientRole' | 'clientCompany' | 'avatarUrl' | 'quote' | 'rating'>

export default function TestimonialsEditorial({ testimonials }: { testimonials: ClientTestimonial[] }) {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden border-b border-[var(--dm-border)] bg-[var(--dm-bg)] py-20 text-[var(--dm-text)] sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-blueprint-grid opacity-40" />
      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-12 xl:px-16">
        <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[var(--dm-accent)]">
          Executive endorsements
        </p>
        <h2 id="testimonials-heading" className="mb-8 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
          Tested in production.<br />Proven at scale.
        </h2>
        <div
          role="region"
          aria-label="Client testimonials"
          tabIndex={0}
          className="flex snap-x snap-proximity gap-5 overflow-x-auto pb-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--dm-accent)]"
        >
          {testimonials.map(({ id, clientName, clientRole, clientCompany, avatarUrl, quote, rating }) => (
            <figure
              key={id}
              className="flex w-[min(100%,26rem)] shrink-0 snap-start flex-col gap-4 rounded-2xl border border-[var(--dm-border)] bg-[var(--dm-surface)] p-6"
            >
              <span className="flex items-center gap-2 text-xs font-semibold text-[var(--dm-accent)]" aria-label={rating + ' out of 5 stars'}>
                <Star className="h-4 w-4" aria-hidden="true" />
                {rating}/5
              </span>
              <blockquote className="flex-1 text-sm leading-relaxed">{quote}</blockquote>
              <figcaption className="flex items-center gap-3 border-t border-[var(--dm-border)] pt-4">
                {avatarUrl && (
                  <Image
                    src={avatarUrl}
                    width={36}
                    height={36}
                    unoptimized
                    alt={`${clientName}, ${clientRole}`}
                    className="h-9 w-9 shrink-0 rounded-full object-cover"
                  />
                )}
                <div>
                  <p className="text-sm font-bold">{clientName}</p>
                  <p className="text-xs text-[var(--dm-text-muted)]">{[clientRole, clientCompany].filter(Boolean).join(' · ')}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

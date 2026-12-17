import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import StudioScene from './StudioScene'
import VariantDesk from './VariantDesk'

const offerings = [
  ['website-development', 'Websites', 'Help visitors find your services, book a call or request a quote.'],
  ['business-automation', 'Workflow automation', 'Move orders and inquiries between tools without copying the same details twice.'],
  ['custom-software', 'Custom software', 'Give your team and clients one place to track requests, documents and approvals.'],
  ['ai-solutions', 'AI tools', 'Search your documents, summarize requests and draft replies for review.'],
  ['digital-marketing', 'Digital marketing', 'Find out which campaigns bring in customers and where visitors drop off.'],
] as const

export default function ServicesEditorial() {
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
            className="group p-4 sm:p-5 rounded-2xl border border-[var(--dm-border)] bg-[var(--dm-surface)] hover:border-[var(--dm-accent)] motion-safe:hover:-translate-y-1 transition-all duration-300 focus-visible:outline-offset-4"
          >
            <StudioScene name={slug} />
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
          className="group rounded-2xl p-4 sm:p-5 bg-[var(--dm-card-bg)] border border-[var(--dm-border)] hover:border-[var(--dm-accent)] motion-safe:hover:-translate-y-1 transition-all duration-300"
        >
          <StudioScene name="contact" />
          <span className="flex items-center justify-between text-xl font-semibold">Discuss your project <ArrowUpRight size={20} aria-hidden /></span>
          <p className="mt-3 leading-relaxed opacity-80">Tell us what you want to change. We can help you choose a starting point.</p>
        </Link>
      </div>
    </section>
  )
}

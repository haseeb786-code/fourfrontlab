import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import VariantDesk from './VariantDesk'

const offerings = [
  ['website-development', 'Websites', 'Help visitors find your services, book a call or request a quote.'],
  ['business-automation', 'Workflow automation', 'Move orders and inquiries between tools without copying the same details twice.'],
  ['custom-software', 'Custom software', 'Give your team and clients one place to track requests, documents and approvals.'],
  ['ai-solutions', 'AI tools', 'Search your documents, summarize requests and draft replies for review.'],
  ['digital-marketing', 'Digital marketing', 'Find out which campaigns bring in customers and where visitors drop off.'],
]

export default function ServicesEditorial() {
  return (
    <section id="services" aria-labelledby="services-heading" className="relative z-10 scroll-mt-20 mx-auto max-w-7xl px-5 sm:px-10 py-14 md:py-24">
      <h2 id="services-heading" className="font-editorial text-5xl md:text-7xl mb-8 tracking-tight">How we can help</h2>
      <VariantDesk />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
        {offerings.map(([slug, title, description]) => (
          <Link key={slug} href={`/services/${slug}`} prefetch={false}
            className="p-6 rounded-2xl border border-[var(--dm-border)] bg-[var(--dm-surface)] hover:border-[var(--dm-accent)] focus-visible:outline-offset-4">
            <h3 className="flex items-center justify-between gap-3 text-xl font-semibold">{title}<ArrowUpRight size={20} aria-hidden /></h3>
            <p className="mt-3 leading-relaxed opacity-80">{description}</p>
          </Link>
        ))}
        <Link href="/contact" prefetch={false} className="flex items-center justify-between rounded-2xl p-6 text-xl font-semibold bg-[var(--dm-card-bg)] hover:underline">
          Discuss your project <ArrowUpRight size={20} aria-hidden />
        </Link>
      </div>
    </section>
  )
}

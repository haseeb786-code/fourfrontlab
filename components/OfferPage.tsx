import Image from 'next/image'
import Navbar from './Navbar'
import Footer from './Footer'
import InquiryForm from './InquiryForm'
import { offers, type Offer } from '@/lib/offers'

export function offerMetadata(key: Offer) {
  const plan = offers[key]
  return { title: plan.title, description: plan.lead, alternates: { canonical: 'https://fourfrontlab.tech/' + key } }
}

export default function OfferPage({ name }: { name: Offer }) {
  const plan = offers[name]
  const app = ['saas-development', 'workflow-automation', 'landing-page'].includes(name)
  const slug = app ? 'traceclient' : 'reflection-elite'
  return <>
    <Navbar />
    <main className="mx-auto max-w-6xl px-5 sm:px-10 pt-32 pb-24">
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <p className="guide-label">{plan.title} · {plan.price === 'Custom quote' ? plan.price : 'From ' + plan.price}</p>
          <h1 className="font-editorial text-5xl sm:text-7xl tracking-tight">{plan.headline}</h1>
          <p className="mt-6 text-lg leading-relaxed">{plan.lead}</p>
          <ul className="mt-6 mb-8 divide-y divide-[var(--dm-border)]">
            {plan.items.map(item => <li className="py-3 flex gap-3" key={item}><span aria-hidden>✓</span>{item}</li>)}
          </ul>
          <a href="#estimate" className="inline-block rounded-full bg-[#a9c8eb] text-[#10150a] px-6 py-4 font-semibold">Get a free estimate ↗</a>
        </div>
        <figure className="rounded-2xl overflow-hidden border border-[var(--dm-border)] bg-[var(--dm-surface)]">
          <Image src={'/images/' + slug + '-site.webp'} width={880} height={550} sizes="(max-width: 1024px) 95vw, 520px" alt={app ? 'TraceClient' : 'Reflection Elite'} className="w-full object-cover object-top aspect-[8/5]"/>
          <figcaption className="p-6 leading-relaxed">{plan.example}<a className="block mt-3 underline underline-offset-4" href={'/portfolio/' + slug}>View the case study</a></figcaption>
        </figure>
      </div>
      <section id="estimate" className="scroll-mt-24 mt-16 max-w-3xl mx-auto rounded-3xl p-6 sm:p-12 text-white bg-[#101419]">
        <h2 className="font-editorial text-4xl">{plan.title} estimate</h2>
        <p className="mt-3 mb-8 text-slate-300">{plan.summary} We’ll confirm the price and timing in writing. Hosting and subscriptions are separate.</p>
        <InquiryForm initialService={plan.title} />
      </section>
    </main>
    <Footer />
  </>
}

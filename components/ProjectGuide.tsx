import Link from 'next/link'
import { ArrowUpRight, Download, Plus } from 'lucide-react'
import { offerKeys, offers } from '@/lib/offers'
import PricingArt from './PricingArt'
import { PanelsTopLeft, PenTool, ShoppingBag, ListChecks, Layers, MousePointer2, Workflow, Wrench, type LucideIcon } from 'lucide-react'

const visuals: Record<string, [LucideIcon, string]> = {
  '/business-website': [PanelsTopLeft, 'lime'],
  '/website-redesign': [PenTool, 'violet'],
  '/ecommerce-development': [ShoppingBag, 'aqua'],
  '/services/shopify-catalog-check': [ListChecks, 'apricot'],
  '/saas-development': [Layers, 'violet'],
  '/landing-page': [MousePointer2, 'lime'],
  '/workflow-automation': [Workflow, 'apricot'],
  '/website-care': [Wrench, 'aqua'],
}

const steps = [
  ['Free consultation', 'Tell us what customers need to do and what gets in their way. We’ll identify a practical first step.'],
  ['Written proposal', 'Review the work, price, delivery dates and payment milestones. Work begins once both sides agree.'],
  ['Design approval', 'For design projects, review the key screens and request changes before development.'],
  ['Build and review', 'See working features in regular demonstrations and give feedback directly to the people building them.'],
  ['Launch and handover', 'We test the agreed features, walk you through the controls and transfer the custom work after final payment.'],
  ['After launch', 'Your proposal sets out the support period, what it covers and how to request additional work.'],
]
const questions = [
  ['How quickly can we start?', 'We aim to reply within one business day. Send your preferred launch date so we can check availability and propose a realistic schedule.'],
  ['When do I pay?', 'For example, a smaller build might use 30% to start, 40% after you approve a working version and 30% before handover. Your signed proposal sets the payment schedule.'],
  ['Who owns the website?', 'After final payment you own the custom code and designs created for you. Themes, fonts and other third-party tools keep their own licenses.'],
  ['What if I need changes?', 'Your proposal lists the included revisions. We explain any extra cost or change in timing and get your approval before adding work.'],
  ['Can we work remotely?', 'Yes. Our four partners work from Islamabad. Choose a preferred call time in your time zone and we’ll confirm by email.'],
  ['What should I send?', 'A link, your goal and a rough deadline are enough. Leave out passwords and customer records. We can discuss confidentiality before reviewing files.'],
]
export default function ProjectGuide({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? 'h1' : 'h2'
  const plans: {title: string; price: string; summary: string; href: string}[] = offerKeys.map(key => ({ ...offers[key], href: '/' + key }))
  plans.splice(3, 0, { title: 'Shopify catalog check', price: '$99', summary: 'Compare up to 100 rows and recheck corrections.', href: '/services/shopify-catalog-check' })
  return <div className="relative z-10 bg-[var(--dm-bg)] text-[var(--dm-text)]">
    <section id="pricing" aria-labelledby="price-title" className="guide-section">
      <div className="price-intro">
        <div>
          <p className="guide-label">Starting prices · USD</p>
          <Heading id="price-title">{standalone ? <>Plans and <em>pricing</em></> : <>What does it <em>cost?</em></>}</Heading>
          <p className="guide-note">We confirm the scope and price in writing before you commit. Hosting, subscriptions and paid licenses are separate.</p>
        </div>
        <PricingArt />
      </div>
      <div className="plan-grid">
        {plans.map(plan => {
          const [Icon, tone] = visuals[plan.href]
          return <Link key={plan.href} href={plan.href} prefetch={false} className={'plan-link ' + tone}>
            <span className="plan-icon"><Icon aria-hidden size={23} strokeWidth={1.75}/></span>
            <div className="plan-copy"><h3>{plan.title}</h3><p>{plan.summary}</p></div>
            <span className="plan-price">{plan.price}</span>
            <span className="plan-arrow"><ArrowUpRight size={17} aria-hidden /></span>
          </Link>
        })}
      </div>
    </section>
    <section id="process" className="bg-[#11150f] text-[#f4f4ed]">
      <div className="guide-section grid md:grid-cols-2 gap-10">
        <div className="md:sticky md:top-28 self-start">
          <p className="guide-label text-[#c8f542]">Working together</p>
          <h2>From first call<br/>to handover.</h2>
          <a className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#c8f542] px-5 py-3 font-semibold text-[#11150f]" href="/consultation">Free 15-minute call <ArrowUpRight size={18}/></a>
          <a className="mt-6 flex w-fit items-center gap-2 underline underline-offset-4 text-sm" href="/four-front-lab.pdf" download><Download size={16}/> Company profile (PDF)</a>
        </div>
        <ol className="ml-4 border-l border-white/25">
          {steps.map(([name, detail], i) => <li className="process-stop relative pl-9 pb-9 last:pb-0" key={name}>
            <span className="absolute -left-4 top-0 rounded-full bg-[#c8f542] text-[#11150f] text-sm font-semibold size-8 grid place-items-center">{i+1}</span>
            <h3 className="text-xl font-semibold">{name}</h3><p className="mt-2 leading-relaxed text-[#c5cbbb]">{detail}</p>
          </li>)}
        </ol>
      </div>
    </section>
    <section id="faq" className="guide-section grid md:grid-cols-[2fr_3fr] gap-9">
      <h2>Before we start</h2>
      <div>{questions.map(([q,a]) => <details key={q} className="group border-t border-[var(--dm-border)] py-5">
        <summary className="flex items-center justify-between cursor-pointer font-semibold gap-4">{q}<Plus className="group-open:rotate-45 transition-transform shrink-0" size={19}/></summary>
        <p className="mt-3 leading-relaxed text-[var(--dm-text-muted)]">{a}</p>
      </details>)}</div>
    </section>
  </div>
}

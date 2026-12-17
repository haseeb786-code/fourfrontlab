import React, { cache } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import InquiryForm from '@/components/InquiryForm'
import { prisma } from '@/lib/prisma'
import { 
  Code, 
  Cpu, 
  Bot, 
  BarChart, 
  Layers, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  HelpCircle,
  ArrowRight,
} from 'lucide-react'
import type { Metadata } from 'next'
import { ServiceJsonLd, BreadcrumbJsonLd } from '@/components/JsonLd'

export const dynamic = 'force-dynamic'

const iconMap: Record<string, any> = {
  Code,
  Cpu,
  Bot,
  BarChart,
  Layers,
}

import defaultServices from '@/lib/service-examples.json'


const getService = cache(async (slug: string) => {
  const fallback = defaultServices.find(service => service.slug === slug)
  try {
    const dbService = await prisma.service.findUnique({
      where: { slug },
    })
    if (dbService) return dbService
  } catch (e) {}
  return fallback ?? null
})

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const service = await getService(slug)

  if (!service) return { title: 'Service | Four Front Lab' }

  return {
    title: `${service.title} | Four Front Lab Pakistan`,
    description: service.shortDesc.slice(0, 150),
    alternates: {
      canonical: `https://fourfrontlab.tech/services/${slug}`,
    },
    openGraph: {
      title: `${service.title} | Four Front Lab`,
      description: service.shortDesc.slice(0, 150),
      url: `https://fourfrontlab.tech/services/${slug}`,
      images: [{ url: '/four-front-lab-workstation.jpg', width: 1200, height: 630, alt: service.title }],
    },
  }
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const service = await getService(slug)

  if (!service) {
    notFound()
  }

  const Icon = iconMap[service.icon] || Code

  let deliverables: string[] = []
  try {
    deliverables = typeof service.deliverables === 'string' ? JSON.parse(service.deliverables) : service.deliverables
  } catch (e) {}

  let benefits: string[] = []
  try {
    benefits = typeof service.benefits === 'string' ? JSON.parse(service.benefits) : service.benefits
  } catch (e) {}

  let techStack: string[] = []
  try {
    techStack = typeof service.techStack === 'string' ? JSON.parse(service.techStack) : service.techStack
  } catch (e) {}

  let faqs: { question: string; answer: string }[] = []
  try {
    faqs = typeof service.faqs === 'string' ? JSON.parse(service.faqs) : service.faqs
  } catch (e) {}

  return (
    <>
      <ServiceJsonLd name={service.title} description={service.shortDesc} />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: service.title, url: `/services/${slug}` },
        ]}
      />
      <Navbar />

      <main className="flex-1 pt-32 pb-24 bg-[#07090e]">
        {/* Back Link & Breadcrumb */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-brand-cyan transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All services</span>
          </Link>
        </div>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="p-8 sm:p-14 rounded-3xl bg-[#0b0f19] border border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-cyan/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="relative z-10 max-w-3xl">
              <div className="w-16 h-16 rounded-2xl bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan flex items-center justify-center mb-6 shadow-glow-cyan">
                <Icon className="w-8 h-8" />
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-6">
                {service.title}
              </h1>
              <p className="text-base sm:text-xl text-slate-300 leading-relaxed mb-8">
                {service.shortDesc}
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#inquiry"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-brand-cyan to-brand-blue text-black shadow-glow-cyan hover:scale-105 transition-all"
                >
                  <span>Discuss your project</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Overview & Value Proposition */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-6">
                Our approach
              </h2>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
                {service.fullDesc}
              </p>

              {/* Measurable Benefits */}
              <h3 className="text-xl font-bold text-white mb-4">
                How this can help
              </h3>
              <div className="space-y-3 mb-8">
                {benefits.map((benefit, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-[#0b0f19] border border-white/5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-200">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Deliverables & Tech Stack */}
            <div className="lg:col-span-5 space-y-8">
              {/* Deliverables Card */}
              <div className="p-8 rounded-3xl bg-[#0b0f19] border border-white/10">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-brand-cyan" />
                  What the project can include
                </h3>
                <ul className="space-y-3">
                  {deliverables.map((del, i) => (
                    <li key={i} className="text-sm text-slate-300 flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-brand-cyan shrink-0"></span>
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Card */}
              <div className="p-8 rounded-3xl bg-[#0b0f19] border border-white/10">
                <h3 className="text-lg font-bold text-white mb-4">
                  Tools we use
                </h3>
                <div className="flex flex-wrap gap-2">
                  {techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-white/5 text-brand-cyan border border-brand-cyan/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs Accordion */}
        {faqs.length > 0 && (
          <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-3">
                Common questions
              </h2>
              <p className="text-sm text-slate-400">
                What to consider before we start.
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-[#0b0f19] border border-white/10 hover:border-brand-cyan/30 transition-colors"
                >
                  <h4 className="text-base font-bold text-white flex items-center gap-2.5 mb-2">
                    <HelpCircle className="w-4 h-4 text-brand-cyan shrink-0" />
                    {faq.question}
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed pl-6.5">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tailored Inquiry Form Box */}
        <section id="inquiry" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-[#0b0f19] border border-brand-cyan/40 shadow-2xl backdrop-blur-xl">
            <div className="text-center max-w-xl mx-auto mb-8">
              <span className="text-xs font-mono text-brand-cyan uppercase tracking-wider block mb-2 font-semibold">
                Direct Engineering Lead Engagement
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
                Tell us about your project
              </h3>
              <p className="text-xs sm:text-sm text-slate-400">
                Share your goals and any deadlines. We’ll review the details and follow up by email.
              </p>
            </div>

            <InquiryForm initialService={service.title} />
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

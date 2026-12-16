import React from 'react'
import Navbar from '@/components/Navbar'
import HeroEditorial from '@/components/HeroEditorial'
import MarqueeEditorial from '@/components/MarqueeEditorial'
import ServicesEditorial from '@/components/ServicesEditorial'
import PortfolioEditorial from '@/components/PortfolioEditorial'
import TeamEditorial from '@/components/TeamEditorial'
import TestimonialsEditorial from '@/components/TestimonialsEditorial'
import DeferredTelemetry from '@/components/DeferredTelemetry'
import ContactEditorial from '@/components/ContactEditorial'
import Footer from '@/components/Footer'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

import type { Metadata } from 'next'
import { ServiceJsonLd, BreadcrumbJsonLd } from '@/components/JsonLd'

export const metadata: Metadata = {
  title: 'Four Front Lab | Web Development & AI Automation Agency Pakistan',
  description:
    'Four Front Lab is a software studio in Islamabad, Pakistan. We design websites, build custom applications and automate day-to-day business tasks.',
  alternates: {
    canonical: 'https://fourfrontlab.tech',
  },
  openGraph: {
    title: 'Four Front Lab | Web Development & AI Automation Agency Pakistan',
    description:
      'Four Front Lab is a software studio in Islamabad, Pakistan. We design websites, build custom applications and automate day-to-day business tasks.',
    url: 'https://fourfrontlab.tech',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Four Front Lab' }],
  },
}

export default async function HomePage() {
  const [projects, testimonials] = await Promise.all([
    prisma.project.findMany({
      where: { published: true, featured: true },
      orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
      take: 4,
      select: {
        title: true, slug: true, client: true, industry: true,
        coverImage: true, techStack: true, createdAt: true,
      },
    }).catch(() => []),
    prisma.testimonial.findMany({
      where: { featured: true },
      orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
      select: {
        id: true, clientName: true, clientCompany: true, clientRole: true,
        avatarUrl: true, quote: true, rating: true,
      },
    }).catch(() => []),
  ])
  return (
    <main className="min-h-screen bg-[var(--dm-bg)] text-[var(--dm-text)] font-sans antialiased overflow-x-hidden transition-colors duration-300">
      {/* Structural JSON-LD for Search Engines */}
      <ServiceJsonLd />
      <BreadcrumbJsonLd items={[{ name: 'Home', url: '/' }]} />
      {/* 00. Interactive Data Packet & Telemetry Stream Canvas (Active in Start & Middle, fades out at End) */}
      <DeferredTelemetry />

      {/* 01. Architectural Blueprint Navigation */}
      <Navbar />

      {/* 02. Architectural Blueprint Hero (High-Contrast Serif H1 + Olive Accent + 3D Isometric Tablet Showcase) */}
      <HeroEditorial />

      {/* 03. Smooth Monospace Tech Stack Marquee in Blueprint Tone */}
      <MarqueeEditorial />

      {/* 04. Sharp Bordered Services Cards (Acid Green Knife-Edge Hover) */}
      <ServicesEditorial />

      {/* 06. Real Photography Portfolio (Grayscale to Color on Hover) */}
      {projects.length > 0 && <PortfolioEditorial projects={projects} />}

      {/* 06.5. Architectural Editorial Team (Staggered Grid & Custom Wireframe Art) */}
      <TeamEditorial />

      {/* 07. Executive Endorsements (Large Acid Green Quotes & Headshots) */}
      {testimonials.length > 0 && <TestimonialsEditorial testimonials={testimonials} />}

      {/* 08. Omnichannel Contact & Direct Minimalist CTA */}
      <ContactEditorial />

      {/* 09. Massive Full-Bleed Editorial Typography Footer */}
      <Footer />
    </main>
  )
}

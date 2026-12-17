import type { Metadata } from 'next'
import { BreadcrumbJsonLd } from '@/components/JsonLd'

export const metadata: Metadata = {
  title: 'Portfolio and case studies',
  description:
    'Explore Reflection Elite and TraceClient, two live Four Front Lab projects, alongside our sample store and dashboard designs.',
  alternates: {
    canonical: 'https://fourfrontlab.tech/portfolio',
  },
  openGraph: {
    title: 'Portfolio and case studies',
    description:
      'Explore Reflection Elite and TraceClient, two live Four Front Lab projects, alongside our sample store and dashboard designs.',
    url: 'https://fourfrontlab.tech/portfolio',
    images: [{ url: '/four-front-lab-workstation.jpg', width: 1200, height: 630, alt: 'Four Front Lab Portfolio' }],
  },
}

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Portfolio', url: '/portfolio' },
        ]}
      />
      {children}
    </>
  )
}

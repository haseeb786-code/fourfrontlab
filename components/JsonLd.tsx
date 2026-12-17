import React from 'react'

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://fourfrontlab.tech'

export function OrganizationJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${baseUrl}/#organization`,
    name: 'Four Front Lab',
    alternateName: ['FourFrontLab', 'Four Front Lab Agency'],
    url: baseUrl,
    logo: {
      '@type': 'ImageObject',
      '@id': `${baseUrl}/#logo`,
      url: `${baseUrl}/four-front-lab-logo.png`,
      contentUrl: `${baseUrl}/four-front-lab-logo.png`,
      width: 512,
      height: 512,
      caption: 'Four Front Lab',
    },
    image: `${baseUrl}/four-front-lab-workstation.jpg`,
    description:
      'Four Front Lab is a four-person studio in Islamabad building websites, online stores and custom software for growing businesses.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Islamabad',
      addressRegion: 'Federal Capital Territory',
      addressCountry: 'PK',
    },
    email: 'fourfrontlab@gmail.com',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+923444741603',
      contactType: 'customer support',
      areaServed: ['PK', 'US', 'GB', 'AE', 'Worldwide'],
      availableLanguage: ['English', 'Urdu'],
    },
    sameAs: [
      'https://instagram.com/fourfrontlab',
      'https://x.com/FourFrontLab',
      'https://facebook.com/fourfrontlab',
      'https://linkedin.com/company/fourfrontlab',
      'https://github.com/fourfrontlab',
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export function WebSiteJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    name: 'Four Front Lab',
    alternateName: 'FourFrontLab',
    url: baseUrl,
    description:
      'Websites, e-commerce and custom software by Four Front Lab in Islamabad, Pakistan.',
    publisher: {
      '@id': `${baseUrl}/#organization`,
    },
      inLanguage: 'en-US',
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export function SiteNavigationJsonLd() {
  const navItems = [
    {
      name: 'Services',
      url: `${baseUrl}/services`,
      description: 'Website design, Shopify catalog checks, workflow automation and custom software.',
    },
    {
      name: 'Pricing',
      url: `${baseUrl}/pricing`,
      description: 'Transparent starting prices in USD, scope details, milestones and monthly care.',
    },
    {
      name: 'Portfolio',
      url: `${baseUrl}/portfolio`,
      description: 'Live client websites including Reflection Elite and TraceClient alongside sample concepts.',
    },
    {
      name: 'Free Consultation',
      url: `${baseUrl}/consultation`,
      description: 'Request a free 15-minute call to discuss your website or software project.',
    },
    {
      name: 'About Us',
      url: `${baseUrl}/about`,
      description: 'Meet the four partners behind Four Front Lab in Islamabad, Pakistan.',
    },
    {
      name: 'Contact',
      url: `${baseUrl}/contact`,
      description: 'Send a project brief or reach us directly at fourfrontlab@gmail.com.',
    },
  ]

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${baseUrl}/#navigation`,
    name: 'Four Front Lab Main Categories',
    itemListElement: navItems.map((item, idx) => ({
      '@type': 'SiteNavigationElement',
      position: idx + 1,
      name: item.name,
      description: item.description,
      url: item.url,
    })),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export function ServiceJsonLd({
  name = 'Websites, online stores and custom software',
  description = 'Website design, Shopify catalog reviews, workflow automation and software development.',
  serviceType = 'Web Development Agency',
}: {
  name?: string
  description?: string
  serviceType?: string
}) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    serviceType,
    description,
    provider: {
      '@id': `${baseUrl}/#organization`,
    },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Worldwide',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Software Engineering Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Website Development',
            description: 'Responsive websites, content management and custom web applications.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Business Automation & Autonomous Workflows',
            description: 'Connect forms, customer records and business tools.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Enterprise AI Solutions & RAG Integrations',
            description: 'Document search, summarization and data extraction with human review.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Custom software',
            description: 'Client portals, internal dashboards and reporting tools.',
          },
        },
      ],
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export function FaqJsonLd({
  faqs,
}: {
  faqs?: Array<{ question: string; answer: string }>
}) {
  const defaultFaqs = [
    {
      question: 'How much does a website cost?',
      answer:
        'We estimate the cost based on the pages, features, content and integrations you need.',
    },
    {
      question: 'How long does it take?',
      answer:
        'We agree on milestones after reviewing your requirements, content and deadlines.',
    },
    {
      question: 'Do you work with small businesses?',
      answer:
        'Yes. We can start with a smaller website and add features as your needs change.',
    },
    {
      question: 'Where are you based?',
      answer:
        'Four Front Lab is based in Islamabad, Pakistan.',
    },
  ]

  const items = faqs || defaultFaqs

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: Array<{ name: string; url: string }>
}) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${baseUrl}${item.url}`,
    })),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export function ArticleJsonLd({
  title,
  description,
  url,
  datePublished,
  dateModified,
  authorName = 'Four Front Lab',
  image = `${baseUrl}/four-front-lab-workstation.jpg`,
}: {
  title: string
  description: string
  url: string
  datePublished: string
  dateModified?: string
  authorName?: string
  image?: string
}) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    image,
    datePublished,
    dateModified: dateModified || datePublished,
    author: {
      '@type': 'Person',
      name: authorName,
    },
    publisher: {
      '@id': `${baseUrl}/#organization`,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url.startsWith('http') ? url : `${baseUrl}${url}`,
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

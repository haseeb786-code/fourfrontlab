const { PrismaClient } = require('@prisma/client')
require('@next/env').loadEnvConfig(process.cwd())

const prisma = new PrismaClient({ datasourceUrl: process.env.DATABASE_URL || 'file:./local.db' })

async function main() {
  console.log('Seeding database for Four Front Lab...')

  // Demo content is fixture data for an empty local database.
  if (!process.env.DATABASE_URL?.startsWith('file:') || process.env.VERCEL
    || await prisma.category.count() || await prisma.project.count()
    || await prisma.service.count() || await prisma.testimonial.count()
    || await prisma.siteSetting.count() || await prisma.mediaAsset.count()) {
    throw new Error('Demo seeding requires an explicit, empty local SQLite content database')
  }

  // 3. Categories
  const categories = await Promise.all([
    prisma.category.create({
      data: {
        name: 'Websites & Digital Experiences',
        slug: 'websites',
        description: 'High-impact 3D, WebGL, and Next.js brand flagships with sub-second performance.',
      },
    }),
    prisma.category.create({
      data: {
        name: 'Web Applications & SaaS',
        slug: 'web-apps',
        description: 'Complex portals, real-time dashboards, and full-stack software products.',
      },
    }),
    prisma.category.create({
      data: {
        name: 'AI & Intelligent Systems',
        slug: 'ai-solutions',
        description: 'Domain-specific LLM copilots, RAG architectures, and predictive machine learning models.',
      },
    }),
    prisma.category.create({
      data: {
        name: 'Business Automation',
        slug: 'automation',
        description: 'Self-healing workflow pipelines, ERP/CRM bridges, and automated document processing.',
      },
    }),
    prisma.category.create({
      data: {
        name: 'E-Commerce & Growth Engines',
        slug: 'ecommerce',
        description: 'Headless commerce storefronts, edge-rendered checkouts, and custom conversion funnels.',
      },
    }),
  ])
  const catMap = Object.fromEntries(categories.map((c) => [c.slug, c.id]))

  for (const { categorySlug, ...data } of require('./live-projects.json')) {
    await prisma.project.create({ data: { ...data, categoryId: catMap[categorySlug] } })
  }

  // 4. Projects (Sample Concept Showcases)
  await prisma.project.create({
    data: {
      title: 'Aetheris — Daily Market & Report Summary',
      slug: 'aetheris-ai',
      client: 'Aetheris Research',
      industry: 'Financial Research Dashboard',
      overview: 'A research dashboard that turns long financial reports into clear, one-page daily briefings so advisors and teams can spot important updates in minutes.',
      problem: 'Advisors and research teams spend hours reading long reports and copying numbers across spreadsheets before they can share a simple update with clients or leadership.',
      solution: 'We designed a clean web dashboard that gathers incoming reports in one place, highlights the key numbers and takeaways in plain language, and lets staff verify any figure against the original document.',
      techStack: JSON.stringify([]),
      results: JSON.stringify({}),
      coverImage: '/images/portfolio-aetheris.webp',
      gallery: JSON.stringify(['/images/portfolio-aetheris.webp']),
      liveUrl: '',
      featured: true,
      order: 1,
      categoryId: catMap['ai-solutions'],
    },
  })

  await prisma.project.create({
    data: {
      title: 'Veloce — Online Custom Car Showroom',
      slug: 'veloce-motors',
      client: 'Veloce Automotive',
      industry: 'Interactive Product Showroom',
      overview: 'An online showroom where buyers can preview paint colors, interior leather finishes, and trim packages before booking a private dealership visit.',
      problem: 'Standard dealership brochures and static photo galleries make it hard for buyers to compare custom paint and interior combinations before visiting in person.',
      solution: 'We designed an interactive showroom page that lets visitors explore finishes visually, see transparent pricing as they customize options, and schedule a showroom appointment directly.',
      techStack: JSON.stringify([]),
      results: JSON.stringify({}),
      coverImage: '/images/portfolio-veloce.webp',
      gallery: JSON.stringify(['/images/portfolio-veloce.webp']),
      liveUrl: '',
      featured: true,
      order: 2,
      categoryId: catMap['websites'],
    },
  })

  await prisma.project.create({
    data: {
      title: 'OmniFlow — Order & Shipment Tracker',
      slug: 'omniflow-automation',
      client: 'OmniLogistics',
      industry: 'Operations & Order Automation',
      overview: 'An operations dashboard that tracks active shipments and matches supplier invoices automatically, cutting out repetitive copy-paste work for office staff.',
      problem: 'Growing distributors and logistics teams often waste hours re-typing shipping details between emails, spreadsheets, and accounting tools—leading to avoidable billing mistakes.',
      solution: 'We designed a single operations board that pulls shipment updates and invoices together automatically, marks matched orders as verified, and flags only the exceptions that need a human review.',
      techStack: JSON.stringify([]),
      results: JSON.stringify({}),
      coverImage: '/images/portfolio-omniflow.webp',
      gallery: JSON.stringify(['/images/portfolio-omniflow.webp']),
      liveUrl: '',
      featured: true,
      order: 3,
      categoryId: catMap['automation'],
    },
  })

  await prisma.project.create({
    data: {
      title: 'Kura Clinic — Online Booking & Video Visits',
      slug: 'kura-health',
      client: 'Kura Clinic',
      industry: 'Healthcare Booking & Portal',
      overview: 'A calm, easy-to-use clinic portal where patients book video appointments from their phone or laptop and doctors review ready-to-send visit summaries.',
      problem: 'Patients get frustrated by complicated medical portals that require app downloads, while doctors lose evenings typing up routine follow-up notes after clinic hours.',
      solution: 'We designed a straightforward appointment and video-visit desk where patients join in one click and doctors can review and send clear follow-up instructions right after each call.',
      techStack: JSON.stringify([]),
      results: JSON.stringify({}),
      coverImage: '/images/portfolio-kura.webp',
      gallery: JSON.stringify(['/images/portfolio-kura.webp']),
      liveUrl: '',
      featured: true,
      order: 4,
      categoryId: catMap['web-apps'],
    },
  })

  await prisma.project.create({
    data: {
      title: 'Novus Atelier — Online Clothing Store',
      slug: 'novus-atelier',
      client: 'Novus Atelier',
      industry: 'Fashion & Apparel Storefront',
      overview: 'A clean, fast-loading online clothing store with clear product photography, helpful size and fit notes, and a simple two-step mobile checkout.',
      problem: 'Slow clothing websites with cluttered pop-ups and confusing size charts cause mobile shoppers to leave before completing their purchase.',
      solution: 'We designed an uncluttered retail storefront that puts product photography, fabric details, size availability, and quick checkout front and center.',
      techStack: JSON.stringify([]),
      results: JSON.stringify({}),
      coverImage: '/images/portfolio-novus.webp',
      gallery: JSON.stringify(['/images/portfolio-novus.webp']),
      liveUrl: '',
      featured: false,
      order: 5,
      categoryId: catMap['ecommerce'],
    },
  })

  await prisma.project.create({
    data: {
      title: 'PulseScale — Sales Lead Inbox & Team Router',
      slug: 'pulsescale',
      client: 'PulseScale',
      industry: 'Sales Inquiry Management',
      overview: 'A shared team inbox that organizes new website quote requests, highlights urgent inquiries, and assigns each lead to the right person immediately.',
      problem: 'When website inquiries land in a single shared email inbox, urgent leads get buried and nobody is sure which team member already replied.',
      solution: 'We designed a clean lead-routing board that prioritizes incoming requests, assigns an owner automatically, and tracks first-reply times across the team.',
      techStack: JSON.stringify([]),
      results: JSON.stringify({}),
      coverImage: '/images/portfolio-pulsescale.webp',
      gallery: JSON.stringify(['/images/portfolio-pulsescale.webp']),
      liveUrl: '',
      featured: false,
      order: 6,
      categoryId: catMap['ai-solutions'],
    },
  })

  // 5. Services
  await prisma.service.create({
    data: {
      title: 'Website Development',
      slug: 'website-development',
      shortDesc: 'Bespoke, lightning-fast digital flagships crafted with modern frameworks, 3D interactions, and conversion-engineered architecture.',
      fullDesc: 'At Four Front Lab, we treat your website as your highest-leverage business asset. We do not use cookie-cutter templates or bloated page builders. Every digital experience we engineer is custom-built with Next.js, TypeScript, and modern styling, yielding sub-second load times, world-class SEO rankings, and immersive 3D/interactive brand narratives that captivate your target market.',
      icon: 'Code',
      deliverables: JSON.stringify([
        'Custom Next.js & React Architecture',
        'Interactive 3D / WebGL Visual Centers',
        'Headless CMS & Content Workflows',
        'Technical SEO & Core Web Vitals (99+)',
        'Multi-device Responsive Optimization',
        'Analytics & Conversion Tracking',
      ]),
      benefits: JSON.stringify([
        'Sub-second load speeds boost search rankings and reduce bounce rates',
        'Distinctive visual branding separates you from generic competitors',
        'Custom admin CMS allows effortless content updates without developers',
        'Zero security vulnerabilities compared to traditional WordPress setups',
      ]),
      techStack: JSON.stringify(['Next.js 14', 'React', 'TypeScript', 'Tailwind CSS', 'Three.js / R3F', 'Prisma', 'Cloudflare Edge']),
      faqs: JSON.stringify([
        {
          question: 'How long does a custom website build take?',
          answer: 'Typical production timelines range from 3 to 6 weeks depending on custom 3D requirements, CMS scope, and complex integrations.',
        },
        {
          question: 'Can our marketing team update text and images easily?',
          answer: 'Yes. Every website comes with our intuitive Four Front Lab Admin CMS where you can modify copy, upload media, publish case studies, and manage inquiries.',
        },
        {
          question: 'Do you provide hosting and post-launch maintenance?',
          answer: 'We provide end-to-end deployment on global edge CDNs with 99.99% uptime guarantees, automated backups, and ongoing optimization retainers.',
        },
      ]),
      order: 1,
    },
  })

  await prisma.service.create({
    data: {
      title: 'Business Automation',
      slug: 'business-automation',
      shortDesc: 'Eliminate repetitive manual tasks, eradicate human data entry errors, and interconnect your entire software stack with self-healing workflows.',
      fullDesc: 'Manual operational friction is the single greatest bottleneck to scaling profitability. Four Front Lab designs and deploys autonomous automation engines that bridge ERPs, CRMs, accounting systems, and customer channels into synchronized, real-time pipelines. Free your high-value talent to focus on revenue while automated systems handle the rest.',
      icon: 'Cpu',
      deliverables: JSON.stringify([
        'Cross-System API & Webhook Bridges',
        'Automated Invoice & Document OCR Extraction',
        'Multi-Tier CRM Lead Routing & Notification Engines',
        'Inventory, Shipping & Logistics Sync',
        'Automated WhatsApp & Email Customer Triggers',
        'Failure-Proof Queue Workers & Error Alerts',
      ]),
      benefits: JSON.stringify([
        'Save 150+ employee hours every month per department',
        'Reduce operational data entry errors to practically 0%',
        'Achieve instant sub-second response times for inbound business inquiries',
        'Scale transaction volume 10x without hiring proportional back-office staff',
      ]),
      techStack: JSON.stringify(['Node.js / TypeScript', 'Python Workflows', 'Redis / BullMQ', 'Prisma ORM', 'Stripe API', 'Make / n8n', 'WhatsApp Business API']),
      faqs: JSON.stringify([
        {
          question: 'What tools and software can you automate?',
          answer: 'Virtually any modern system with an API or webhook: Salesforce, HubSpot, QuickBooks, Xero, Stripe, Shopify, Google Workspace, Slack, custom SQL databases, and legacy endpoints.',
        },
        {
          question: 'What happens if a third-party service experiences downtime?',
          answer: 'We build fault-tolerant architectures with automatic exponential backoff retry queues, transaction idempotency, and immediate escalation alerts so no data is ever lost.',
        },
      ]),
      order: 2,
    },
  })

  await prisma.service.create({
    data: {
      title: 'AI Solutions & Integrations',
      slug: 'ai-solutions',
      shortDesc: 'Custom LLM agents, proprietary vector retrieval (RAG), multimodal assistants, and predictive models tailored to your business knowledge base.',
      fullDesc: 'Artificial intelligence is only valuable when it produces concrete business leverage. We do not ship generic wrappers. Four Front Lab engineers domain-specific AI workflows, intelligent document processors, autonomous customer agents, and internal analytical assistants that operate securely on your private company data.',
      icon: 'Bot',
      deliverables: JSON.stringify([
        'Proprietary RAG & Vector Knowledge Retrieval',
        'Autonomous Task-Execution AI Agents',
        'Intelligent Multimodal Document Extraction',
        'Custom Fine-Tuning & Prompt Optimization',
        'Role-Based Secure LLM Copilots for Teams',
        'Real-Time AI Audio & Transcription Pipelines',
      ]),
      benefits: JSON.stringify([
        'Empower teams to interrogate complex company databases in natural language',
        'Automate 80% of customer support queries with contextual accuracy',
        'Accelerate executive document synthesis from hours to seconds',
        'Protect enterprise data privacy with isolated, secure inference boundaries',
      ]),
      techStack: JSON.stringify(['OpenAI GPT-4o', 'Claude 3.5 Sonnet', 'Google Gemini 1.5 Pro', 'LangChain / LlamaIndex', 'Pinecone / pgvector', 'FastAPI', 'Next.js UI']),
      faqs: JSON.stringify([
        {
          question: 'Is our private company data used to train public AI models?',
          answer: 'Never. We enforce strict enterprise zero-data-retention APIs and self-hosted vector databases, ensuring your proprietary IP remains 100% confidential and compliant.',
        },
        {
          question: 'Can the AI perform actions rather than just answering questions?',
          answer: 'Yes. We specialize in tool-augmented agents that can verify user permissions, query internal databases, generate PDF reports, trigger emails, and create CRM records automatically.',
        },
      ]),
      order: 3,
    },
  })

  await prisma.service.create({
    data: {
      title: 'Digital Marketing & Growth',
      slug: 'digital-marketing',
      shortDesc: 'Data-backed performance marketing, programmatic SEO engines, and conversion rate optimization that transform clicks into enterprise pipeline.',
      fullDesc: 'Traffic without conversion is vanity. Four Front Lab fuses technical engineering with high-intent performance marketing. From high-converting landing page architectures and programmatic SEO pages to dynamic retargeting funnels and granular multi-touch attribution, we build sustainable growth engines.',
      icon: 'BarChart',
      deliverables: JSON.stringify([
        'High-Converting Funnel & Landing Page Architecture',
        'Technical & Programmatic SEO Systems',
        'Advanced Multi-Touch Attribution & Event Tracking',
        'Automated A/B Testing Infrastructure',
        'Paid Acquisition Strategy (Meta, Google, LinkedIn)',
        'Full-Funnel CRO & Heatmap Analysis',
      ]),
      benefits: JSON.stringify([
        'Lower customer acquisition cost (CAC) through laser-targeted messaging',
        'Multiply conversion rates on existing traffic by 2x to 4x',
        'Dominate high-intent search queries with automated programmatic landing pages',
        'Unify marketing spend and actual closed revenue in real-time dashboards',
      ]),
      techStack: JSON.stringify(['Google Tag Manager', 'PostHog', 'Mixpanel', 'Meta Pixel / CAPI', 'Google Ads', 'Vercel Edge Config', 'Tailwind CSS']),
      faqs: JSON.stringify([
        {
          question: 'How do you approach Conversion Rate Optimization (CRO)?',
          answer: 'We combine user session recordings, heatmaps, and systematic multivariate tests on headlines, social proof placement, and form micro-interactions to continually push conversion rates higher.',
        },
        {
          question: 'What makes your SEO different from traditional agencies?',
          answer: 'We build programmatic, server-rendered architectures that load in 200ms and programmatically generate high-intent search landing pages with perfect Core Web Vitals.',
        },
      ]),
      order: 4,
    },
  })

  await prisma.service.create({
    data: {
      title: 'Custom Business Solutions',
      slug: 'custom-software',
      shortDesc: 'Tailored web applications, internal operational hubs, customer portals, and specialized software engineered precisely to your exact business workflow.',
      fullDesc: 'Off-the-shelf software forces your business into someone else\'s rigid box. When your operational advantage demands bespoke tooling, Four Front Lab develops tailored SaaS platforms, internal management portals, and client portals built to scale reliably under heavy enterprise usage.',
      icon: 'Layers',
      deliverables: JSON.stringify([
        'Custom Web Portals & Enterprise Dashboards',
        'Role-Based Access Control (RBAC) & Security',
        'Interactive Data Visualizations & Reporting',
        'Scalable Relational Database Schemas',
        'Third-Party Payment & Billing Integrations',
        'Comprehensive API Documentation & Testing',
      ]),
      benefits: JSON.stringify([
        'Own your software asset entirely with zero recurring per-seat SaaS tax',
        'Unify fragmented spreadsheets into a single source of operational truth',
        'Give clients a branded, white-glove digital portal that builds loyalty',
        'Scale your system freely without arbitrary vendor limitations',
      ]),
      techStack: JSON.stringify(['Next.js', 'TypeScript', 'Prisma ORM', 'PostgreSQL / SQLite', 'Tailwind CSS', 'Docker', 'Stripe Connect']),
      faqs: JSON.stringify([
        {
          question: 'How do we get started if we only have a rough concept?',
          answer: 'We run a structured 1-week Discovery & Scoping Sprint where our technical leads map out system architecture, database models, interactive wireframes, and an exact milestone roadmap.',
        },
        {
          question: 'Do we own the intellectual property (IP) and source code?',
          answer: '100%. Upon completion, full copyright, source code repositories, and deployment assets are completely transferred to your organization.',
        },
      ]),
      order: 5,
    },
  })

  // 6. Testimonials
  await prisma.testimonial.createMany({
    data: [
      {
        clientName: 'Marcus Vance',
        clientRole: 'Chief Technology Officer',
        clientCompany: 'Aetheris Capital',
        avatarUrl: '/images/avatar-marcus.jpg',
        quote: 'Four Front Lab engineered our market intelligence platform in record time. Their fusion of high-performance Next.js interfaces with secure AI models delivered an immediate 78% reduction in research turnaround. Unmatched technical caliber.',
        rating: 5,
        featured: true,
      },
      {
        clientName: 'Elena Rostova',
        clientRole: 'VP of Brand & Innovation',
        clientCompany: 'Veloce Motors',
        avatarUrl: '/images/avatar-elena.jpg',
        quote: 'The 3D interactive showroom they built exceeded every expectation. It won accolades across the design community and drove a 320% surge in qualified private viewings. They are truly in a league of their own.',
        rating: 5,
        featured: true,
      },
      {
        clientName: 'David Chen',
        clientRole: 'Head of Global Operations',
        clientCompany: 'OmniLogistics',
        avatarUrl: '/images/avatar-david.jpg',
        quote: 'Before Four Front Lab, our team spent half their day manually reconciling freight manifests. Their custom automation workflows saved us over 1,200 hours monthly and paid for themselves in under seven weeks.',
        rating: 5,
        featured: true,
      },
      {
        clientName: 'Sarah Jenkins',
        clientRole: 'Chief Commercial Officer',
        clientCompany: 'Novus Paris',
        avatarUrl: '/images/avatar-sarah.jpg',
        quote: 'Our international conversion rate jumped by 185% after Four Front Lab rebuilt our digital flagship. Sub-second page loads, effortless admin controls, and seamless WhatsApp lead routing. Simply exceptional.',
        rating: 5,
        featured: true,
      },
    ],
  })

  // 7. Inquiries
  await prisma.inquiry.createMany({
    data: [
      {
        name: 'Alexander Wright',
        email: 'a.wright@summitventures.co',
        phone: '+1 (415) 890-2341',
        company: 'Summit Ventures',
        service: 'AI Solutions & Integrations',
        budget: '$25,000 - $50,000',
        timeline: '1 - 2 Months',
        message: 'We need a bespoke internal LLM system to analyze private equity term sheets, extract debt covenants, and cross-reference historic fund performance metrics.',
        status: 'new',
        priority: 'urgent',
        notes: 'High-priority prospect. Book introductory architecture demo as soon as possible.',
      },
      {
        name: 'Sophia Laurent',
        email: 'sophia@laurentatelier.fr',
        phone: '+33 6 12 34 56 78',
        company: 'Laurent Haute Horlogerie',
        service: 'Website Development',
        budget: '$15,000 - $25,000',
        timeline: '2 - 3 Months',
        message: 'Looking for a luxury digital flagship with interactive 3D watch mechanisms and VIP private consultation scheduling via WhatsApp.',
        status: 'contacted',
        priority: 'high',
        notes: 'Introductory call completed on Monday. Sent 3D interactive portfolio case study.',
      },
      {
        name: 'Michael Sterling',
        email: 'msterling@apexsupply.com',
        phone: '+1 (312) 555-0199',
        company: 'Apex Supply Chain',
        service: 'Business Automation',
        budget: '$50,000+',
        timeline: 'Immediate',
        message: 'Currently using NetSuite and 4 carrier portals. We need complete automation for carrier billing matching and bill-of-lading processing.',
        status: 'qualified',
        priority: 'urgent',
        notes: 'Qualified budget and timeline. Technical discovery call scheduled for Thursday 2 PM EST.',
      },
      {
        name: 'Rachel Adams',
        email: 'rachel@pulsepay.io',
        phone: '+1 (650) 443-8821',
        company: 'PulsePay',
        service: 'Custom Business Solutions',
        budget: '$25,000 - $50,000',
        timeline: '1 - 2 Months',
        message: 'Need a custom compliance merchant portal with real-time KYB document verification and role-based permissions.',
        status: 'converted',
        priority: 'high',
        notes: 'Contract signed. Project kickoff in progress with engineering team.',
      },
    ],
  })

  // 8. Site Settings
  const settings = [
    { key: 'site_name', value: 'Four Front Lab' },
    { key: 'site_tagline', value: 'Engineering Next-Generation Digital Experiences, Intelligent Automation & Scalable Software' },
    { key: 'whatsapp_number', value: '+92 344 474 1603' },
    { key: 'whatsapp_raw', value: '+923444741603' },
    { key: 'contact_email', value: 'haseebsays123@gmail.com' },
    { key: 'office_address', value: 'Islamabad, Pakistan' },
    { key: 'social_twitter', value: 'https://x.com/fourfrontlab' },
    { key: 'social_linkedin', value: 'https://linkedin.com/company/fourfrontlab' },
    { key: 'social_github', value: 'https://github.com/haseeb786-code/fourfrontlab' },
    { key: 'meta_title', value: 'Four Front Lab | Premium Digital Agency & Software Engineering' },
    { key: 'meta_description', value: 'Four Front Lab is an elite digital engineering agency specializing in bespoke web development, business process automation, AI integration, and high-performance custom software.' },
  ]

  for (const s of settings) {
    await prisma.siteSetting.create({
      data: s,
    })
  }

  // 9. Media Assets sample
  await prisma.mediaAsset.createMany({
    data: [
      {
        fileName: 'logo.jpeg',
        fileUrl: '/logo.jpeg',
        mimeType: 'image/jpeg',
        sizeBytes: 34159,
        altText: 'Four Front Lab Official Logo',
      },
      {
        fileName: 'portfolio-aetheris.jpg',
        fileUrl: '/images/portfolio-aetheris.jpg',
        mimeType: 'image/jpeg',
        sizeBytes: 120400,
        altText: 'Aetheris AI Financial Intelligence Platform',
      },
      {
        fileName: 'portfolio-veloce.jpg',
        fileUrl: '/images/portfolio-veloce.jpg',
        mimeType: 'image/jpeg',
        sizeBytes: 145000,
        altText: 'Veloce Motors 3D Configurator',
      },
    ],
  })

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

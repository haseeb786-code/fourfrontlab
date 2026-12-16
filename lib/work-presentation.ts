export interface RawWorkInput {
  id?: string
  title: string
  slug: string
  client?: string
  industry: string
  overview: string
  problem?: string
  solution?: string
  coverImage?: string | null
  liveUrl?: string | null
  category?: { name: string; slug?: string } | null
}

export interface NormalizedWork {
  slug: string
  title: string
  client: string
  industry: string
  filterGroup: 'stores' | 'apps' | 'automation'
  isLiveSite: boolean
  liveUrl: string | null
  liveHost: string | null
  coverImage: string
  overview: string
  highlights: string[]
  problem: string
  solution: string
}

const curatedWork: Record<string, Omit<NormalizedWork, 'slug'>> = {
  'reflection-elite': {
    title: 'Reflection Elite',
    client: 'Reflection Elite',
    industry: 'Online Mirror Store · India',
    filterGroup: 'stores',
    isLiveSite: true,
    liveUrl: 'https://reflectionelite.com',
    liveHost: 'reflectionelite.com',
    coverImage: '/images/reflection-elite-site.webp',
    overview:
      'An online mirror store in India where shoppers can browse handcrafted wall and vanity mirrors, see how each frame looks inside a real room, and order the right size with confidence.',
    highlights: [
      'Room-view photography so buyers can picture size and style at home',
      'Organized collections with quick search and mobile-friendly cart',
      'Clear product dimensions and direct inquiry support for custom sizes',
    ],
    problem:
      'Buying a decorative mirror online is difficult when photos only show the product on a blank background. Shoppers hesitate when they cannot judge frame finish, proportions, and how the mirror fits above real furniture.',
    solution:
      'We built a clean, fast online storefront that pairs real room photography with clear dimensions, browsable collections, instant search, and a straightforward shopping cart on phones and desktops.',
  },
  traceclient: {
    title: 'TraceClient',
    client: 'TraceClient',
    industry: 'Lead Discovery Tool · SaaS',
    filterGroup: 'apps',
    isLiveSite: true,
    liveUrl: 'https://traceclient.tech',
    liveHost: 'traceclient.tech',
    coverImage: '/images/traceclient-site.webp',
    overview:
      'A web tool for freelancers and agencies that finds local businesses without a website, organizes their phone and address details, and helps teams reach out without messy spreadsheets.',
    highlights: [
      'Search by city and business type to find companies missing a website',
      'Save promising contacts into one organized follow-up list',
      'Prepare personalized outreach notes in minutes instead of hours',
    ],
    problem:
      'Freelancers and small agencies looking for local clients often spend hours clicking through map listings one by one and copying phone numbers into spreadsheets just to see which businesses still need a website.',
    solution:
      'We created a focused search and follow-up workspace where users choose a location and category, immediately see businesses with no website listed, save leads, and track outreach in one place.',
  },
  'aetheris-ai': {
    title: 'Aetheris — Daily Market & Report Summary',
    client: 'Aetheris Research',
    industry: 'Financial Research Dashboard',
    filterGroup: 'automation',
    isLiveSite: false,
    liveUrl: null,
    liveHost: null,
    coverImage: '/images/portfolio-aetheris.webp',
    overview:
      'A research dashboard that turns long financial reports into clear, one-page daily briefings so advisors and teams can spot important updates in minutes.',
    highlights: [
      'Plain-English summaries of lengthy PDF reports and market updates',
      'Simple search bar that jumps straight to the original source page',
      'At-a-glance portfolio and revenue overview for morning briefings',
    ],
    problem:
      'Advisors and research teams spend hours reading long reports and copying numbers across spreadsheets before they can share a simple update with clients or leadership.',
    solution:
      'We designed a clean web dashboard that gathers incoming reports in one place, highlights the key numbers and takeaways in plain language, and lets staff verify any figure against the original document.',
  },
  'veloce-motors': {
    title: 'Veloce — Online Custom Car Showroom',
    client: 'Veloce Automotive',
    industry: 'Interactive Product Showroom',
    filterGroup: 'stores',
    isLiveSite: false,
    liveUrl: null,
    liveHost: null,
    coverImage: '/images/portfolio-veloce.webp',
    overview:
      'An online showroom where buyers can preview paint colors, interior leather finishes, and trim packages before booking a private dealership visit.',
    highlights: [
      'Visual color and interior trim switcher with live price updates',
      'Side-by-side package details written for buyers, not engineers',
      'One-step form to book a private viewing or request a brochure',
    ],
    problem:
      'Standard dealership brochures and static photo galleries make it hard for buyers to compare custom paint and interior combinations before visiting in person.',
    solution:
      'We designed an interactive showroom page that lets visitors explore finishes visually, see transparent pricing as they customize options, and schedule a showroom appointment directly.',
  },
  'omniflow-automation': {
    title: 'OmniFlow — Order & Shipment Tracker',
    client: 'OmniLogistics',
    industry: 'Operations & Order Automation',
    filterGroup: 'automation',
    isLiveSite: false,
    liveUrl: null,
    liveHost: null,
    coverImage: '/images/portfolio-omniflow.webp',
    overview:
      'An operations dashboard that tracks active shipments and matches supplier invoices automatically, cutting out repetitive copy-paste work for office staff.',
    highlights: [
      'Live table of active shipments with clear delivery status labels',
      'Automatic matching between purchase orders and carrier invoices',
      'Early alerts when a delivery is delayed or needs attention',
    ],
    problem:
      'Growing distributors and logistics teams often waste hours re-typing shipping details between emails, spreadsheets, and accounting tools—leading to avoidable billing mistakes.',
    solution:
      'We designed a single operations board that pulls shipment updates and invoices together automatically, marks matched orders as verified, and flags only the exceptions that need a human review.',
  },
  'kura-health': {
    title: 'Kura Clinic — Online Booking & Video Visits',
    client: 'Kura Clinic',
    industry: 'Healthcare Booking & Portal',
    filterGroup: 'apps',
    isLiveSite: false,
    liveUrl: null,
    liveHost: null,
    coverImage: '/images/portfolio-kura.webp',
    overview:
      'A calm, easy-to-use clinic portal where patients book video appointments from their phone or laptop and doctors review ready-to-send visit summaries.',
    highlights: [
      'Simple online scheduling with automatic SMS appointment reminders',
      'Browser-based video calls with no app download required for patients',
      'Clean post-visit care summaries ready for doctor approval',
    ],
    problem:
      'Patients get frustrated by complicated medical portals that require app downloads, while doctors lose evenings typing up routine follow-up notes after clinic hours.',
    solution:
      'We designed a straightforward appointment and video-visit desk where patients join in one click and doctors can review and send clear follow-up instructions right after each call.',
  },
  'novus-atelier': {
    title: 'Novus Atelier — Online Clothing Store',
    client: 'Novus Atelier',
    industry: 'Fashion & Apparel Storefront',
    filterGroup: 'stores',
    isLiveSite: false,
    liveUrl: null,
    liveHost: null,
    coverImage: '/images/portfolio-novus.webp',
    overview:
      'A clean, fast-loading online clothing store with clear product photography, helpful size and fit notes, and a simple two-step mobile checkout.',
    highlights: [
      'Fast collection pages built for shoppers browsing on their phones',
      'Clear size availability and fit guides right on every product card',
      'Streamlined shopping bag and checkout to reduce abandoned carts',
    ],
    problem:
      'Slow clothing websites with cluttered pop-ups and confusing size charts cause mobile shoppers to leave before completing their purchase.',
    solution:
      'We designed an uncluttered retail storefront that puts product photography, fabric details, size availability, and quick checkout front and center.',
  },
  pulsescale: {
    title: 'PulseScale — Sales Lead Inbox & Team Router',
    client: 'PulseScale',
    industry: 'Sales Inquiry Management',
    filterGroup: 'automation',
    isLiveSite: false,
    liveUrl: null,
    liveHost: null,
    coverImage: '/images/portfolio-pulsescale.webp',
    overview:
      'A shared team inbox that organizes new website quote requests, highlights urgent inquiries, and assigns each lead to the right person immediately.',
    highlights: [
      'Instant WhatsApp and email alerts when a new quote request arrives',
      'Automatic assignment to the right salesperson by service or budget',
      'Clear response timers so no customer inquiry sits unanswered',
    ],
    problem:
      'When website inquiries land in a single shared email inbox, urgent leads get buried and nobody is sure which team member already replied.',
    solution:
      'We designed a clean lead-routing board that prioritizes incoming requests, assigns an owner automatically, and tracks first-reply times across the team.',
  },
}

function isRealExternalLiveUrl(url?: string | null): url is string {
  if (!url || !url.startsWith('https://')) return false
  try {
    const host = new URL(url).hostname.toLowerCase()
    if (host.endsWith('.fourfrontlab.com') || host.endsWith('.example.com')) return false
    return true
  } catch {
    return false
  }
}

export function normalizeWork(project: RawWorkInput): NormalizedWork {
  const preset = curatedWork[project.slug]
  if (preset) {
    return {
      slug: project.slug,
      ...preset,
    }
  }

  const realLive = isRealExternalLiveUrl(project.liveUrl)
  const liveHost = realLive ? new URL(project.liveUrl!).hostname.replace(/^www\./, '') : null
  const badLogoCover =
    !project.coverImage ||
    project.coverImage === '/logo.jpeg' ||
    /\/images\/portfolio-(default|aetheris|veloce|omniflow|kura|novus|pulsescale)\.jpg$/.test(project.coverImage)

  const catSlug = project.category?.slug || ''
  const filterGroup: NormalizedWork['filterGroup'] =
    catSlug === 'ecommerce' || catSlug === 'websites'
      ? 'stores'
      : catSlug === 'automation' || catSlug === 'ai-solutions'
        ? 'automation'
        : 'apps'

  return {
    slug: project.slug,
    title: project.title,
    client: project.client || project.title,
    industry: project.industry || project.category?.name || 'Custom Project',
    filterGroup,
    isLiveSite: realLive,
    liveUrl: realLive ? project.liveUrl! : null,
    liveHost,
    coverImage: badLogoCover ? '/images/portfolio-aetheris.webp' : project.coverImage!,
    overview: project.overview,
    highlights: [
      'Clear, mobile-friendly layout tailored to your customers',
      'Simple admin controls so your team can update content easily',
    ],
    problem:
      project.problem ||
      'The business needed a clearer, faster online experience that customers and staff could use without friction.',
    solution:
      project.solution ||
      'We designed and built a clean web solution focused on speed, clarity, and straightforward day-to-day management.',
  }
}

export const offers = {
  'business-website': {
    title: 'Business website', price: '$499', headline: 'Turn local searches into customer inquiries.',
    summary: 'Up to five pages, a contact form and a mobile layout.',
    lead: 'Give customers one place to see what you do, where you work and how to reach you.',
    items: ['A homepage built around your main service', 'Service and location details using your content', 'Click-to-call and inquiry links tested on phones'],
    example: 'See how Reflection Elite helps visitors browse a range of products and ask about a particular size.',
  },
  'website-redesign': {
    title: 'Website redesign', price: 'Custom quote', headline: 'Make the next step easier to find.',
    summary: 'A review of your current site and a redesign plan.',
    lead: 'Send a link to a page where customers get stuck. We’ll walk through it on a phone and suggest what to change first.',
    items: ['A review of navigation, readability and loading', 'An updated layout for your most important page', 'A plan for keeping links and forms working at launch'],
    example: 'Explore a live example of mobile navigation and collection browsing at Reflection Elite.',
  },
  'ecommerce-development': {
    title: 'Shopify store', price: '$799', headline: 'Help shoppers choose the right product.',
    summary: 'Theme setup, up to ten products and a checkout test.',
    lead: 'We organize your first collection, make product choices clear and check the path from product page to checkout.',
    items: ['A storefront using a free theme', 'Product images, prices and options from your catalog', 'Cart, shipping and checkout checks before handover'],
    example: 'See how Reflection Elite presents mirrors in real rooms, with collections and sizes shoppers can compare.',
  },
  'saas-development': {
    title: 'Custom SaaS', price: '$1,999', headline: 'Launch one useful workflow first.',
    summary: 'A focused first version with sign-in and one core workflow.',
    lead: 'Tell us what your first users need to accomplish. We’ll define the smallest version they can start using and testing.',
    items: ['A walkthrough of the main user journey', 'Sign-in and a working dashboard', 'One agreed workflow with saved data and handover notes'],
    example: 'TraceClient lets users search by area and business type, review results and save leads for follow-up.',
  },
  'landing-page': {
    title: 'Landing page', price: '$199', headline: 'Give your campaign one clear destination.',
    summary: 'One responsive page with an inquiry form.',
    lead: 'Bring your offer, images and copy. We’ll arrange them around one action a visitor can take.',
    items: ['One page for one offer', 'A mobile layout with a clear call to action', 'A tested contact form'],
    example: 'See how TraceClient introduces one search task and lets visitors try it on the first screen.',
  },
  'workflow-automation': {
    title: 'Business automation', price: '$299', headline: 'Spend less time copying the same details.',
    summary: 'One recurring task connecting two compatible tools.',
    lead: 'Show us a task you repeat each week. We’ll check that your tools can exchange the information and agree on a test case.',
    items: ['A map of your current steps', 'One automated handoff', 'An example run and instructions for handling exceptions'],
    example: 'See how TraceClient brings business discovery and saved contact lists into one place.',
  },
  'website-care': {
    title: 'Monthly maintenance', price: '$79/month', headline: 'Keep your website ready for customers.',
    summary: 'A monthly form check, link review and one small content edit.',
    lead: 'We check the pages customers rely on, report issues and agree on any larger fixes before starting them.',
    items: ['Monthly contact form test', 'Review of links on key pages', 'One text or image update and a short report'],
    example: 'See the kind of product pages, menus and customer journeys we check on a storefront like Reflection Elite.',
  },
} as const

export type Offer = keyof typeof offers
export const offerKeys = Object.keys(offers) as Offer[]

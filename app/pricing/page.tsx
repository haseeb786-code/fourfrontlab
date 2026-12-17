import Navbar from '@/components/Navbar'
import ProjectGuide from '@/components/ProjectGuide'
import Footer from '@/components/Footer'
import { BreadcrumbJsonLd } from '@/components/JsonLd'

const title = 'Pricing and project packages'
const description = 'Compare starting prices for websites, Shopify stores, custom software and maintenance. See what is included and how payments work.'
const url = 'https://fourfrontlab.tech/pricing'
export const metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, images: ['/four-front-lab-workstation.jpg'] },
}

export default function Pricing() {
  return <>
    <Navbar />
    <main className="pt-16">
      <BreadcrumbJsonLd items={[{ name: 'Home', url: '/' }, { name: 'Pricing', url }]} />
      <ProjectGuide standalone />
    </main>
    <Footer />
  </>
}

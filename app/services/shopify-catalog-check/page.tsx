import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import InquiryForm from '@/components/InquiryForm'

export const metadata = {
  title: 'Variant Desk | Shopify catalog checks',
  description: 'Compare your original catalog with your Shopify export before launch. See a sample report and request a review of your products, prices and variants.',
  alternates: { canonical: 'https://fourfrontlab.tech/services/shopify-catalog-check' },
}

const rows = [
  ['Navy shirt, M', '$22', '$22', 'Matches'],
  ['Navy shirt, L', '$22', '$2', 'Check price'],
  ['Navy shirt, XL', '1 row', 'Missing', 'Restore size'],
  ['Red shirt, S', '1 row', '2 rows', 'Review duplicate'],
]

export default function ShopifyCheck() {
  return (
    <>
      <Navbar />
      <main className="bg-[#0b0e13] text-white px-5 pt-32 pb-20">
        <div className="max-w-5xl mx-auto">
          <p className="text-[#a9c8eb] font-semibold tracking-widest text-sm uppercase">Variant Desk</p>
          <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight mt-4 max-w-3xl">Check your Shopify catalog before launch</h1>
          <p className="text-lg leading-relaxed text-slate-300 max-w-2xl mt-6">A missing size can hide behind a duplicate product. We compare your original spreadsheet with a Shopify test export and tell you which items need attention.</p>
          <div className="flex flex-wrap gap-6 items-center my-8">
            <a className="rounded-full px-6 py-3 font-semibold bg-[#a9c8eb] text-black hover:bg-white" href="#request">Request a catalog check</a>
            <a className="underline underline-offset-4" href="#sample">See sample report</a>
          </div>
          <section id="sample" className="scroll-mt-24 rounded-2xl border border-slate-700 bg-[#141921] p-4 sm:p-8 mt-12">
            <h2 className="text-2xl font-semibold">Sample report</h2>
            <p className="text-slate-300 mt-3 mb-5">Both files have four rows. Three items need review. This example uses fictional data.</p>
            <table className="w-full text-left text-xs sm:text-base leading-relaxed">
              <caption className="sr-only">Original and Shopify catalog comparison in US dollars</caption>
              <thead><tr>{['Item','Original','Shopify','Action'].map(label =>
                <th key={label} scope="col" className="pr-1 py-3 text-slate-300">{label}</th>)}</tr></thead>
              <tbody>{rows.map(([item, original, imported, action]) => (
                <tr key={item} className="border-t border-slate-700">
                  <th scope="row" className="py-4 pr-2 text-left font-medium">{item}</th>
                  <td className="pr-2">{original}</td><td className="pr-2">{imported}</td>
                  <td className={action === 'Matches' ? 'text-[#a9c8eb]' : 'text-amber-200'}>{action}</td>
                </tr>
              ))}</tbody>
            </table>
            <a href="/variant-desk-sample.csv" download className="inline-block mt-5 font-medium underline underline-offset-4">Download sample report (CSV)</a>
          </section>
          <h2 className="text-3xl font-semibold mt-14">How it works</h2>
          <ol className="grid sm:grid-cols-3 gap-7 mt-6 text-slate-300 leading-relaxed">
            <li><strong className="block text-white">1. Start with a sample</strong>Tell us about your migration. From $99 for up to 100 rows, including one recheck. We agree on a secure file transfer method before you share data.</li>
            <li><strong className="block text-white">2. Get a correction list</strong>We compare product codes, sizes, colors and prices across both files. You get a list of differences and suggested fixes.</li>
            <li><strong className="block text-white">3. Recheck the changes</strong>Your team updates the catalog. We compare the revised export and flag anything still unresolved.</li>
          </ol>
          <section id="request" className="scroll-mt-24 max-w-2xl mt-14 mx-auto">
            <h2 className="text-3xl font-semibold">Request a catalog check</h2>
            <p className="mt-3 mb-6 text-slate-300">Share your approximate row count and launch date. We’ll email you to confirm scope and pricing. Leave out store credentials and customer data.</p>
            <InquiryForm initialService="Shopify catalog check" />
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}

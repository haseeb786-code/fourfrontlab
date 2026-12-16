import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export default function VariantDesk() {
  return (
    <Link href="/services/shopify-catalog-check" prefetch={false}
      className="group flex flex-col gap-5 md:flex-row md:items-center justify-between rounded-2xl bg-[#c8f542] text-[#141910] p-6 sm:p-9 focus-visible:outline-offset-4">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest">Variant Desk</p>
        <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight mt-2">Moving products to Shopify?</h3>
        <p className="mt-2 max-w-xl leading-relaxed">We compare your old catalog with your Shopify export to find missing sizes, duplicate items and price changes before launch.</p>
      </div>
      <span className="inline-flex items-center gap-2 font-semibold underline underline-offset-4">See a sample report <ArrowUpRight aria-hidden size={19} /></span>
    </Link>
  )
}

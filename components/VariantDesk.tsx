'use client'

import Link from 'next/link'
import { ArrowUpRight, CheckCircle2, AlertTriangle } from 'lucide-react'
import { useEffect, useRef } from 'react'

const diffRows = [
  { sku: 'Navy shirt', label: 'Missing size XL', status: 'warn' },
  { sku: 'Red shirt', label: 'Duplicate item', status: 'warn' },
  { sku: 'Linen shirt', label: 'Price matches', status: 'ok' },
]

export default function VariantDesk() {
  const monitor = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const stage = monitor.current
    if (!stage) return
    const observer = new IntersectionObserver(([entry]) => {
      stage.toggleAttribute('data-active', entry.isIntersecting)
    })
    observer.observe(stage)
    return () => observer.disconnect()
  }, [])

  return (
    <Link
      href="/services/shopify-catalog-check"
      prefetch={false}
      className="group grid grid-cols-1 lg:grid-cols-12 gap-6 items-center rounded-2xl border border-[var(--dm-border)] bg-[var(--dm-surface)] text-[var(--dm-text)] p-4 sm:p-9 focus-visible:outline-offset-4 overflow-hidden relative transition-transform duration-300 hover:-translate-y-0.5"
    >
      <div className="lg:col-span-7">
        <p className="text-xs font-bold uppercase tracking-widest">Variant Desk</p>
        <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight mt-2">
          Moving products to Shopify?
        </h3>
        <p className="mt-2 max-w-xl leading-relaxed">
          We compare your old catalog with your Shopify export to find missing sizes, duplicate items and price changes before launch.
        </p>
        <span className="mt-5 inline-flex items-center gap-2 font-semibold underline underline-offset-4">
          See a sample report <ArrowUpRight aria-hidden size={19} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </span>
      </div>

      {/* Animated Workstation Preview */}
      <div ref={monitor} className="lg:col-span-5 monitor-stage" aria-hidden="true">
        <div className="monitor-screen rounded-xl bg-[#11150e] text-[#f5f5f0] border border-[#2a3322] shadow-2xl overflow-hidden">
          {/* Monitor Top Bar */}
          <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/10 bg-[#181d14]">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-400/80" />
              <span className="w-2 h-2 rounded-full bg-amber-400/80" />
              <span className="w-2 h-2 rounded-full bg-[#a9c8eb]" />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-white/60">
              Sample catalog check
            </span>
          </div>

          {/* Scanning Body */}
          <div className="relative p-2 sm:p-3.5 space-y-2 font-mono text-[11px]">
            <div className="catalog-beam pointer-events-none absolute inset-x-0 h-6 bg-gradient-to-b from-transparent via-[#a9c8eb]/15 to-transparent" />

            {diffRows.map((row, idx) => (
              <div
                key={row.sku}
                style={{ animationDelay: idx * 120 + "ms" }}
                className="catalog-row flex items-center justify-between gap-2 rounded-lg bg-white/5 px-2.5 py-1.5 border border-white/5"
              >
                <span className="text-white/70">{row.sku}</span>
                <span className="truncate text-white/90">{row.label}</span>
                {row.status === 'ok' ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#a9c8eb] shrink-0" />
                ) : (
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Link>
  )
}

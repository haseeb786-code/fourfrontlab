'use client'

import React, { useState, useEffect, useRef } from 'react'
import { Send, CheckCircle2, MessageSquare, AlertCircle, Sparkles, ArrowRight } from 'lucide-react'

interface InquiryFormProps {
  initialService?: string
  whatsappNumber?: string
}

const serviceOptions = [
  'Website Development',
  'Business Automation',
  'AI Solutions & Integrations',
  'Digital Marketing & Growth',
  'Custom Business Solutions',
  'Shopify catalog check',
  'Not sure yet',
]

const budgetOptions = [
  'Not sure yet',
  'Under $500',
  '$500 to $999',
  '$1,000 to $2,499',
  '$2,500 to $4,999',
  '$5,000 to $9,999',
  '$10,000 or more',
]

const timelineOptions = [
  'Immediate (< 2 weeks)',
  '1 - 2 Months',
  '2 - 3 Months',
  'Flexible / Planning',
]

export default function InquiryForm({
  initialService = 'Not sure yet',
  whatsappNumber = '+923444741603',
}: InquiryFormProps) {
  const call = initialService === 'Free 15-minute consultation'
  const [slot, setSlot] = useState('')
  const [reference, setReference] = useState('')
  const catalog = initialService === 'Shopify catalog check'
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: initialService,
    budget: 'Not sure yet',
    timeline: 'Flexible / Planning',
    message: '',
  })

  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const isMountedRef = useRef(true)

  useEffect(() => {
    isMountedRef.current = true
    return () => {
      isMountedRef.current = false
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (loading) return
    if (call && (!slot || !(new Date(slot).getTime() > Date.now()))) {
      setError('Choose a time in the future.')
      return
    }
    const timeline = call ? new Date(slot).toISOString().slice(0, 16).replace('T', ' ') + ' UTC' : formData.timeline
    setLoading(true)
    setError(null)

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...formData, timeline }),
      })

      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit inquiry')
      }

      if (isMountedRef.current) {
        setReference(data.inquiry.id.slice(-8))
        setFormData({ ...formData, timeline })
        setSubmitted(true)
      }
    } catch (err: any) {
      if (isMountedRef.current) {
        setError(err.message || 'An unexpected error occurred. Please try again or reach out on WhatsApp.')
      }
    } finally {
      if (isMountedRef.current) {
        setLoading(false)
      }
    }
  }

  // Pre-filled WhatsApp message for immediate follow up
  const cleanPhone = whatsappNumber.replace(/[^0-9]/g, '')
  const whatsappSummary = encodeURIComponent(
    'Hi Four Front Lab, I would like to follow up on inquiry #' + reference
  )
  const whatsappFollowupUrl = `https://wa.me/${cleanPhone}?text=${whatsappSummary}`

  if (submitted) {
    return (
      <div className="p-8 sm:p-10 rounded-3xl bg-[#0d121c]/90 border border-brand-cyan/40 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl text-center" role="status">
        <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 mx-auto flex items-center justify-center mb-6">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">
          Request received · #{reference}
        </h3>
        <p className="text-slate-300 text-sm max-w-md mx-auto mb-8 leading-relaxed">
          Thank you, <span className="text-brand-cyan font-medium">{formData.name}</span>. {call ? 'We will email you to confirm your time or suggest another. Your call is pending confirmation.' : 'We aim to reply by email within one business day.'}
        </p>

        <div className="p-5 rounded-2xl bg-white/5 border border-white/10 max-w-md mx-auto mb-8 text-left">
          <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
            Inquiry Summary
          </div>
          <div className="text-sm text-slate-200 space-y-1">
            <p><span className="text-slate-400">Service:</span> {formData.service}</p>
            {!call && <p>Budget · {formData.budget}</p>}
            <p><span className="text-slate-400">{call ? 'Requested time' : 'Timeline'}</span> {formData.timeline}</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={whatsappFollowupUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-emerald-500 to-teal-400 text-black shadow-lg shadow-emerald-500/20 hover:scale-105 transition-all"
          >
            <MessageSquare className="w-4 h-4" />
            Continue on WhatsApp
          </a>
          <button
            onClick={() => {
              setSlot('')
              setSubmitted(false)
              setFormData({
                name: '',
                email: '',
                phone: '',
                company: '',
                service: initialService,
                budget: 'Not sure yet',
                timeline: 'Flexible / Planning',
                message: '',
              })
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-xl font-semibold text-sm bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div role="alert" className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm flex items-start gap-3">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Row 1: Name & Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="inquiry-name" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
            Your Full Name *
          </label>
          <input
            type="text"
            required
            id="inquiry-name" autoComplete="name" minLength={2} maxLength={100}
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g. Alex Turner"
            className="w-full px-4 py-3 rounded-xl bg-[#090d15] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan transition-all text-sm"
          />
        </div>
        <div>
          <label htmlFor="inquiry-email" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
            Email address *
          </label>
          <input
            type="email"
            required
            id="inquiry-email" autoComplete="email" maxLength={150}
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="alex@company.com"
            className="w-full px-4 py-3 rounded-xl bg-[#090d15] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan transition-all text-sm"
          />
        </div>
      </div>

      {call && <div>
        <label htmlFor="preferred-time" className="block text-sm text-white mb-2">Preferred date and time in your local time zone *</label>
        <input id="preferred-time" required type="datetime-local" value={slot} onChange={e => setSlot(e.target.value)}
          className="block min-w-0 w-full rounded-xl border border-white/20 bg-[#11151c] p-3 text-white [color-scheme:dark]" />
        {slot && <p className="text-sm mt-2 text-slate-300">{Intl.DateTimeFormat().resolvedOptions().timeZone} · Subject to confirmation</p>}
      </div>}
      <details className="text-slate-300">
      <summary className="cursor-pointer text-sm mb-4">Add optional details</summary>
      <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="inquiry-phone" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
            Phone / WhatsApp (Optional)
          </label>
          <input
            type="tel"
            id="inquiry-phone"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+92 300 0000000"
            className="w-full px-4 py-3 rounded-xl bg-[#090d15] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan transition-all text-sm"
          />
        </div>
        <div>
          <label htmlFor="inquiry-company" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
            Company / Organization
          </label>
          <input
            type="text"
            id="inquiry-company"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            placeholder="e.g. Acme Corp"
            className="w-full px-4 py-3 rounded-xl bg-[#090d15] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan transition-all text-sm"
          />
        </div>
      </div>

      {initialService === "Not sure yet" && <>
      <div>
        <span id="inquiry-service" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
          Service of Interest
        </span>
        <div role="group" aria-labelledby="inquiry-service" className="grid grid-cols-2 sm:grid-cols-2 gap-2">
          {serviceOptions.map((srv) => (
            <button
              type="button"
              key={srv}
              aria-pressed={formData.service === srv}
              onClick={() => setFormData({ ...formData, service: srv })}
              className={`px-3 py-2.5 rounded-xl text-xs font-medium border text-left transition-all ${
                formData.service === srv
                  ? 'bg-brand-cyan/15 border-brand-cyan text-brand-cyan shadow-sm shadow-brand-cyan/20'
                  : 'bg-[#090d15] border-white/10 text-slate-300 hover:border-white/20'
              }`}
            >
              {srv}
            </button>
          ))}
        </div>
      </div>

      {/* Budget & Timeline Selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="inquiry-budget" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
            Estimated budget (USD)
          </label>
          <select
            id="inquiry-budget"
            value={formData.budget}
            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-[#090d15] border border-white/10 text-white focus:outline-none focus:border-brand-cyan transition-all text-sm cursor-pointer"
          >
            {budgetOptions.map((opt) => (
              <option key={opt} value={opt} className="bg-[#090d15] text-white">
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="inquiry-timeline" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
            Desired Launch Timeline
          </label>
          <select
            id="inquiry-timeline"
            value={formData.timeline}
            onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-[#090d15] border border-white/10 text-white focus:outline-none focus:border-brand-cyan transition-all text-sm cursor-pointer"
          >
            {timelineOptions.map((opt) => (
              <option key={opt} value={opt} className="bg-[#090d15] text-white">
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      </>}
      </div>
      </details>
      <div>
        <label htmlFor="inquiry-message" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
          {call ? 'What would you like to discuss?' : 'Project details'} *
        </label>
        <textarea
          required
          rows={4}
          id="inquiry-message" minLength={5} maxLength={5000}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder={catalog ? "For example, 350 rows of shirts in different sizes. Launch planned for May." : "What would you like to build or improve? Who will use it?"}
          className="w-full px-4 py-3 rounded-xl bg-[#090d15] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan transition-all text-sm resize-none"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full relative group inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-base font-bold text-black bg-[#c8f542] hover:opacity-95 shadow-glow-cyan transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:pointer-events-none"
      >
        {loading ? (
          <>
            <span className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></span>
            <span>Sending…</span>
          </>
        ) : (
          <>
            <span>{call ? 'Request a call' : 'Send inquiry'}</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </>
        )}
      </button>

      <p className="text-center text-sm text-slate-400">
        We use your details to confirm and respond to your request. Please leave out confidential information. <a href="/privacy" className="underline">Privacy policy</a>
      </p>
    </form>
  )
}

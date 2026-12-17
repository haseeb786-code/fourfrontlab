// Email notification utility for new business inquiries
// Supports Resend, webhook notifications
// Falls back gracefully without blocking database persistence

export interface LeadNotificationPayload {
  name: string
  email: string
  phone?: string | null
  company?: string | null
  service?: string | null
  budget?: string | null
  timeline?: string | null
  message: string
}

export async function sendLeadNotification(lead: LeadNotificationPayload, inquiryId: string): Promise<{
  success: boolean
  provider?: string
  error?: string
}> {
  const notificationWebhook = process.env.LEAD_NOTIFICATION_WEBHOOK
  const resendApiKey = process.env.RESEND_API_KEY
  const notifyEmail = process.env.NOTIFICATION_RECIPIENT_EMAIL?.trim()

  // Google sends the team a reference and the customer a separate receipt. No project text is shared.
  const endpoint = process.env.APPS_SCRIPT_URL?.trim()
  if (endpoint) {
    const token = process.env.APPS_SCRIPT_TOKEN?.trim()
    try {
      const url = new URL(endpoint)
      if (!token || url.origin !== 'https://script.google.com' || !url.pathname.startsWith('/macros/s/') || !url.pathname.endsWith('/exec')) {
        throw new Error('Invalid alert configuration')
      }
      const response = await fetch(url, {
        method: 'POST',
        signal: AbortSignal.timeout(15000),
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token, ref: inquiryId.slice(-8),
          email: lead.email,
          call: lead.service === 'Free 15-minute consultation',
        }),
      })
      if (response.ok && (await response.json()).ok === true) {
        return { success: true, provider: 'apps-script' }
      }
    } catch {
      // Do not log tokens, redirect URLs or response content.
    }
    console.error('Apps Script delivery unconfirmed for inquiry', inquiryId.slice(-8))
    return { success: false, error: 'Lead saved. Alert delivery unconfirmed.' }
  }

  // 1. Webhook Notification (e.g. Slack / Discord / Zapier)
  if (notificationWebhook) {
    try {
      const response = await fetch(notificationWebhook, {
        method: 'POST',
        signal: AbortSignal.timeout(5000),
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: `🔥 New Lead Captured: ${lead.name} (${lead.company || 'Individual'})\nEmail: ${lead.email}\nPhone: ${lead.phone || 'N/A'}\nService: ${lead.service || 'General'}\nBudget: ${lead.budget || 'N/A'}\nTimeline: ${lead.timeline || 'N/A'}\nMessage: ${lead.message}`,
          lead,
        }),
      })

      if (response.ok) {
        return { success: true, provider: 'webhook' }
      }
    } catch (err: any) {
      console.error('[Notification Error - Webhook]:', err?.message || err)
    }
  }

  // 2. Resend API Email Integration
  if (resendApiKey && notifyEmail) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        signal: AbortSignal.timeout(5000),
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: 'Four Front Lab <notifications@alerts.fourfrontlab.tech>',
          to: [notifyEmail],
          subject: 'New project inquiry | Four Front Lab #' + inquiryId.slice(-8),
          text: [
            'A new inquiry is ready for review.',
            '',
            'Open the admin dashboard to view the message and contact details.',
            'https://fourfrontlab.tech/admin/inquiries',
            '',
            'Sign in with your Four Front Lab admin account.',
          ].join('\n'),
        }),
      })

      if (response.ok) {
        return { success: true, provider: 'resend' }
      }
      console.error('Resend rejected a lead alert', response.status)
    } catch {
      console.error('Lead alert request failed')
    }
  }

  // Graceful fallback: lead is safely stored in database
  return {
    success: false,
    error: 'Lead saved. Notification not sent.',
  }
}

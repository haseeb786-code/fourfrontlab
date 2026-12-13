// Email notification utility for new business inquiries
// Supports Resend, Webhook, and SMTP-compatible endpoints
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

export async function sendLeadNotification(lead: LeadNotificationPayload): Promise<{
  success: boolean
  provider?: string
  error?: string
}> {
  const notificationWebhook = process.env.LEAD_NOTIFICATION_WEBHOOK
  const resendApiKey = process.env.RESEND_API_KEY
  const notifyEmail = process.env.NOTIFICATION_RECIPIENT_EMAIL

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
          from: 'Four Front Lab <notifications@fourfrontlab.tech>',
          to: [notifyEmail],
          subject: `⚡ New Project Inquiry: ${lead.name} (${lead.service || 'General'})`,
          text: [
            'New project inquiry',
            'Name: ' + lead.name,
            'Email: ' + lead.email,
            'Phone: ' + (lead.phone || 'Not provided'),
            'Company: ' + (lead.company || 'Not provided'),
            'Service: ' + (lead.service || 'General Inquiry'),
            'Budget: ' + (lead.budget || 'Not specified'),
            'Timeline: ' + (lead.timeline || 'Not specified'),
            '',
            lead.message,
          ].join('\n'),
        }),
      })

      if (response.ok) {
        return { success: true, provider: 'resend' }
      }
    } catch (err: any) {
      console.error('[Notification Error - Resend]:', err?.message || err)
    }
  }

  // Graceful fallback: lead is safely stored in database
  return {
    success: false,
    error: 'External email service not configured. Lead successfully persisted in CRM database.',
  }
}

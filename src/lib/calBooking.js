/**
 * Cal.com scheduling & async project brief delivery helpers.
 */
export const CAL_BOOKING_URL = (
  import.meta.env.VITE_CAL_LINK ||
  'https://cal.com/omeu-hq-egqxgh/product-discovery-call'
).trim()

export const BRIEF_TARGET_EMAIL = (
  import.meta.env.VITE_BRIEF_EMAIL || 'omeuhq.consultancy@gmail.com'
).trim()
export const FORMSPREE_URL = (import.meta.env.VITE_FORMSPREE_URL || '').trim()
export const WEB3FORMS_KEY = (
  import.meta.env.VITE_WEB3FORMS_KEY || '9125c8d4-fbb9-4f71-9964-012ef86f7633'
).trim()
export const OMEU_CONTACT_EMAIL = BRIEF_TARGET_EMAIL || 'omeuhq.consultancy@gmail.com'

export function isCalConfigured() {
  return /^https?:\/\/(app\.)?cal\.com\//i.test(CAL_BOOKING_URL)
}

export function isBriefDeliveryConfigured() {
  return Boolean(FORMSPREE_URL || WEB3FORMS_KEY)
}

/**
 * Extracts the `username/event-slug` path required by Cal.com's official inline embed SDK.
 */
export function getCalSlug() {
  if (!isCalConfigured()) return ''
  try {
    const url = new URL(CAL_BOOKING_URL)
    return url.pathname.replace(/^\/+|\/+$/g, '')
  } catch {
    return ''
  }
}

/**
 * Builds a pre-filled Cal.com scheduling URL with guest name, email, and project brief.
 */
export function buildCalSchedulingUrl({ name = '', email = '', service = '', notes = '' } = {}) {
  if (!isCalConfigured()) return ''
  try {
    const url = new URL(CAL_BOOKING_URL)
    if (name.trim()) url.searchParams.set('name', name.trim())
    if (email.trim()) url.searchParams.set('email', email.trim())
    const combinedNotes = [service ? `Engagement: ${service}` : '', notes.trim()]
      .filter(Boolean)
      .join(' — ')
    if (combinedNotes) url.searchParams.set('notes', combinedNotes)
    return url.toString()
  } catch {
    return ''
  }
}

/**
 * Builds a pre-filled mailto link for async briefs.
 */
export function buildAsyncBriefMailto({ name = '', email = '', service = '', notes = '' } = {}) {
  const subject = `[Omeu HQ] ${service || 'Project'} Brief — ${name || 'Founder'}`
  const bodyLines = [
    `Name: ${name || '-'}`,
    `Work Email: ${email || '-'}`,
    `Engagement / Focus: ${service || 'General Inquiry'}`,
    '',
    'Product Challenge / Notes:',
    notes || '-',
  ]
  const params = new URLSearchParams({
    subject,
    body: bodyLines.join('\n'),
  })
  return `mailto:${OMEU_CONTACT_EMAIL}?${params.toString()}`
}

/**
 * Dispatches an async project brief via Web3Forms, Formspree, or FormSubmit.
 */
export async function sendProjectBrief({ name, email, service, notes }) {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    throw new Error('You appear to be offline. Please check your internet connection and try again.')
  }

  if (WEB3FORMS_KEY) {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: `[Omeu HQ] ${service} Brief from ${name}`,
        from_name: name,
        email,
        replyto: email,
        engagement: service,
        message: notes,
      }),
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok || data.success === false) {
      throw new Error(data.message || 'Unable to send brief via Web3Forms.')
    }
    return { delivered: true, provider: 'web3forms' }
  }

  if (FORMSPREE_URL) {
    const res = await fetch(FORMSPREE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name,
        email,
        engagement: service,
        message: notes,
        _subject: `[Omeu HQ] ${service} Brief from ${name}`,
      }),
    })
    if (!res.ok) throw new Error('Unable to send brief via Formspree.')
    return { delivered: true, provider: 'formspree' }
  }

  if (BRIEF_TARGET_EMAIL) {
    const formData = new FormData()
    formData.append('name', name)
    formData.append('email', email)
    formData.append('_replyto', email)
    formData.append('_subject', `[Omeu HQ] ${service} Brief from ${name}`)
    formData.append('_template', 'table')
    formData.append('_captcha', 'false')
    formData.append('engagement', service)
    formData.append('message', notes)

    const res = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(BRIEF_TARGET_EMAIL)}`,
      {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      }
    )
    const data = await res.json().catch(() => ({}))
    if (!res.ok || data.success === 'false' || data.success === false) {
      throw new Error(data.message || 'Email delivery endpoint could not be reached.')
    }
    return { delivered: true, provider: 'formsubmit' }
  }

  return { delivered: false, provider: null }
}

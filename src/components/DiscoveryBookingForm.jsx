import { useState, useEffect } from 'react'
import altArrowDown from '../assets/alt-arrow-down.svg'
import {
  buildAsyncBriefMailto,
  buildCalSchedulingUrl,
  getCalSlug,
  isBriefDeliveryConfigured,
  isCalConfigured,
  OMEU_CONTACT_EMAIL,
  sendProjectBrief,
} from '../lib/calBooking'
import CalInlineEmbed from './CalInlineEmbed'
import GoogleMeetIcon from './GoogleMeetIcon'

const BOOKING_SERVICE_OPTIONS = [
  'Discovery Call',
  'Product Audits ($750 / ₦200,000)',
  'Product Discovery ($2,000 / ₦450,000)',
  'Product Design ($6,000+ / ₦800,000+)',
  'Product Redesign ($7,000+ / ₦800,000+)',
  'Product Partnership (Retainer · Scope-dependent)',
  'Strategic Consultation ($150 / ₦75,000)',
]

/**
 * Dual-mode engagement flow shared by BookingModal and AskOmeuWidget:
 * - "cal": Official Cal.com inline scheduler (`embed.js`)
 * - "brief": Async project brief form for founders who prefer not to hop on a call
 */
export default function DiscoveryBookingForm({
  initialService = 'Discovery Call',
  initialMode = 'cal',
  controlledMode,
  onModeChange,
  hideTabs = false,
  compact = false,
  onCancel,
  onSubmitted,
}) {
  const [internalMode, setInternalMode] = useState(initialMode)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [service, setService] = useState(initialService || 'Discovery Call')
  const [notes, setNotes] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [deliveryResult, setDeliveryResult] = useState(null)

  const mode = controlledMode ?? internalMode
  const setMode = (nextMode) => {
    setInternalMode(nextMode)
    if (nextMode === 'cal') {
      setDeliveryResult(null)
      setSubmitError('')
    }
    onModeChange?.(nextMode)
  }

  useEffect(() => {
    setService(initialService || 'Discovery Call')
  }, [initialService])

  const calConfigured = isCalConfigured()
  const calSlug = getCalSlug()
  const calUrl = buildCalSchedulingUrl({ service })
  const mailtoUrl = buildAsyncBriefMailto({ name, email, service, notes })
  const emailConfigured = isBriefDeliveryConfigured()

  const handleBriefSubmit = async (e) => {
    e.preventDefault()
    setSubmitError('')
    setSubmitting(true)
    try {
      const result = await sendProjectBrief({ name, email, service, notes })
      setDeliveryResult(result)
      onSubmitted?.({ mode: 'brief', name, email, service, notes, mailtoUrl, ...result })
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Failed to send brief.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className={compact ? 'space-y-3' : 'space-y-5'}>
      {!hideTabs && (
        <div
          role="tablist"
          aria-label="Booking preference"
          className="grid grid-cols-2 gap-1.5 rounded-[2px] border border-[var(--omeu-border)] bg-[var(--omeu-surface)] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'cal'}
            onClick={() => setMode('cal')}
            className={`flex h-[38px] items-center justify-center gap-1.5 rounded-[2px] px-3 text-[13.5px] font-normal tracking-[-0.03em] transition-colors omeu-focus ${
              mode === 'cal'
                ? 'bg-[var(--omeu-primary)] text-[var(--omeu-on-primary)]'
                : 'text-[var(--omeu-sec-900)] hover:text-[var(--omeu-title)]'
            }`}
          >
            <span className="truncate">Schedule a Call</span>
            <GoogleMeetIcon
              dotVariant={mode === 'cal' ? 'dark' : 'light'}
              className="size-4 shrink-0"
            />
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={mode === 'brief'}
            onClick={() => setMode('brief')}
            className={`flex h-[38px] items-center justify-center rounded-[2px] px-3 text-[13.5px] font-normal tracking-[-0.03em] transition-colors omeu-focus ${
              mode === 'brief'
                ? 'bg-[var(--omeu-primary)] text-[var(--omeu-on-primary)]'
                : 'text-[var(--omeu-sec-900)] hover:text-[var(--omeu-title)]'
            }`}
          >
            <span className="truncate">No Call · Send Brief</span>
          </button>
        </div>
      )}

      {mode === 'cal' ? (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
            <p className="text-[var(--omeu-sec-800)]">
              Don&apos;t want a call?{' '}
              <button
                type="button"
                onClick={() => setMode('brief')}
                className="font-medium text-[var(--omeu-title)] underline underline-offset-2 hover:text-[var(--omeu-primary)] omeu-focus"
              >
                Send us your project details
              </button>
            </p>
            {calConfigured && calUrl && (
              <a
                href={calUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[32px] shrink-0 items-center justify-center rounded-[2px] border border-[var(--omeu-border)] bg-[var(--omeu-surface)] px-3 text-[12.5px] font-normal text-[var(--omeu-title)] transition-colors hover:bg-[var(--omeu-blush)] omeu-focus"
              >
                Open in Cal.com
              </a>
            )}
          </div>

          {calConfigured && calSlug ? (
            <CalInlineEmbed
              calLink={calSlug}
              notes={service && service !== 'Discovery Call' ? `Focus: ${service}` : ''}
              compact={compact}
            />
          ) : (
            <div className="space-y-3 rounded-[2px] border border-[var(--omeu-border)] bg-[var(--omeu-surface)] p-4">
              <p className="text-[14px] font-normal text-[var(--omeu-title)]">
                Discovery Calls are scheduled via Cal.com
              </p>
              <button
                type="button"
                onClick={() => setMode('brief')}
                className="inline-flex h-[38px] items-center justify-center rounded-[2px] bg-[var(--omeu-primary)] px-4 text-[13px] font-normal text-[var(--omeu-on-primary)] hover:bg-[var(--omeu-primary-hover)] omeu-focus"
              >
                Send Async Brief Instead
              </button>
            </div>
          )}
        </div>
      ) : deliveryResult ? (
        <div
          className={`space-y-3 rounded-[4px] border border-[var(--omeu-border)] bg-[var(--omeu-surface)] ${
            compact ? 'p-4' : 'p-6'
          }`}
        >
          <p className={`${compact ? 'text-[16px]' : 'text-[20px]'} font-normal text-[var(--omeu-title)]`}>
            {deliveryResult.delivered
              ? `Brief sent, ${name || 'Founder'}.`
              : `Brief ready to send, ${name || 'Founder'}.`}
          </p>
          <p className={`${compact ? 'text-[13.5px]' : 'text-[15px]'} font-light leading-[1.5] text-[var(--omeu-sec-900)]`}>
            {deliveryResult.delivered ? (
              <>
                Your <strong className="font-medium text-[var(--omeu-deep)]">{service}</strong>{' '}
                brief has been sent to{' '}
                <strong className="font-medium text-[var(--omeu-deep)]">{OMEU_CONTACT_EMAIL}</strong>
                . We&apos;ll reply to{' '}
                <strong className="font-medium text-[var(--omeu-deep)]">{email}</strong> shortly.
              </>
            ) : (
              <>
                Your email app should open with your pre-filled{' '}
                <strong className="font-medium text-[var(--omeu-deep)]">{service}</strong> brief. If
                it didn&apos;t open automatically, click below to send it directly.
              </>
            )}
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            {!deliveryResult.delivered && (
              <a
                href={mailtoUrl}
                className="inline-flex h-[40px] items-center justify-center rounded-[2px] bg-[var(--omeu-primary)] px-4 text-[13.5px] text-[var(--omeu-on-primary)] hover:bg-[var(--omeu-primary-hover)] omeu-focus"
              >
                Send via Email App
              </a>
            )}
            <button
              type="button"
              onClick={() => setDeliveryResult(null)}
              className="inline-flex h-[40px] items-center justify-center rounded-[2px] border border-[var(--omeu-border)] bg-[var(--omeu-canvas)] px-4 text-[13.5px] text-[var(--omeu-title)] hover:bg-[var(--omeu-blush)] omeu-focus"
            >
              Edit Brief
            </button>
            {onCancel && !compact && (
              <button
                type="button"
                onClick={onCancel}
                className="inline-flex h-[40px] items-center justify-center rounded-[2px] bg-[var(--omeu-blush)] px-4 text-[13.5px] text-[var(--omeu-pri-300)] hover:text-[var(--omeu-title)] omeu-focus"
              >
                Done
              </button>
            )}
          </div>
        </div>
      ) : (
        <form onSubmit={handleBriefSubmit} className={compact ? 'space-y-3' : 'space-y-4'}>
          <p className="text-[13px] font-light leading-[1.45] text-[var(--omeu-sec-800)]">
            {emailConfigured
              ? 'Prefer async? Share your details below—we reply directly by email.'
              : 'Prefer async? Share your details below (no call required).'}
          </p>

          {submitError && (
            <p
              role="alert"
              className="rounded-[2px] border border-red-400/40 bg-red-500/10 px-3 py-2 text-[13px] text-[var(--omeu-deep)]"
            >
              {submitError}
            </p>
          )}

          <div>
            <label
              htmlFor={compact ? 'chat-booking-name' : 'booking-name'}
              className="block text-[13px] sm:text-[14px] font-normal text-[var(--omeu-title)]"
            >
              Your Name
            </label>
            <input
              id={compact ? 'chat-booking-name' : 'booking-name'}
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Adaeze Okafor"
              className={`mt-1.5 w-full rounded-[2px] border border-[var(--omeu-border)] bg-[var(--omeu-surface-elevated)] px-3.5 text-[16px] sm:text-[14px] leading-[1.35] text-[var(--omeu-deep)] placeholder:text-[var(--omeu-pri-200)] omeu-focus ${
                compact ? 'py-2' : 'py-2.5'
              }`}
            />
          </div>

          <div>
            <label
              htmlFor={compact ? 'chat-booking-email' : 'booking-email'}
              className="block text-[13px] sm:text-[14px] font-normal text-[var(--omeu-title)]"
            >
              Work Email
            </label>
            <input
              id={compact ? 'chat-booking-email' : 'booking-email'}
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="founder@company.com"
              className={`mt-1.5 w-full rounded-[2px] border border-[var(--omeu-border)] bg-[var(--omeu-surface-elevated)] px-3.5 text-[16px] sm:text-[14px] leading-[1.35] text-[var(--omeu-deep)] placeholder:text-[var(--omeu-pri-200)] omeu-focus ${
                compact ? 'py-2' : 'py-2.5'
              }`}
            />
          </div>

          <div>
            <label
              htmlFor={compact ? 'chat-booking-service' : 'booking-service'}
              className="block text-[13px] sm:text-[14px] font-normal text-[var(--omeu-title)]"
            >
              Engagement / Focus
            </label>
            <div className="relative mt-1.5">
              <select
                id={compact ? 'chat-booking-service' : 'booking-service'}
                value={service}
                onChange={(e) => setService(e.target.value)}
                className={`w-full appearance-none rounded-[2px] border border-[var(--omeu-border)] bg-[var(--omeu-surface-elevated)] pl-3.5 pr-10 text-[16px] sm:text-[14px] leading-[1.35] text-[var(--omeu-deep)] omeu-focus ${
                  compact ? 'py-2' : 'py-2.5'
                }`}
              >
                {!BOOKING_SERVICE_OPTIONS.includes(service) && (
                  <option value={service}>{service}</option>
                )}
                {BOOKING_SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <img
                src={altArrowDown}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 omeu-icon-tint"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor={compact ? 'chat-booking-notes' : 'booking-notes'}
              className="block text-[13px] sm:text-[14px] font-normal text-[var(--omeu-title)]"
            >
              What product challenge are you exploring?
            </label>
            <textarea
              id={compact ? 'chat-booking-notes' : 'booking-notes'}
              rows={compact ? 2 : 3}
              required
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Share a quick overview of your product, stage, or decision ahead..."
              className="mt-1.5 w-full rounded-[2px] border border-[var(--omeu-border)] bg-[var(--omeu-surface-elevated)] px-3.5 py-2.5 text-[16px] sm:text-[14px] leading-[1.4] text-[var(--omeu-deep)] placeholder:text-[var(--omeu-pri-200)] omeu-focus"
            />
          </div>

          <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2 pt-1">
            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className={`w-full sm:w-auto rounded-[2px] bg-[var(--omeu-blush)] px-4 text-[14px] text-[var(--omeu-pri-300)] hover:text-[var(--omeu-title)] omeu-focus ${
                  compact ? 'h-[40px]' : 'h-[44px] px-5 text-[15px]'
                }`}
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              disabled={submitting}
              className={`inline-flex w-full sm:w-auto items-center justify-center gap-[8px] rounded-[2px] bg-[var(--omeu-primary)] px-5 font-normal text-[var(--omeu-on-primary)] transition-colors hover:bg-[var(--omeu-primary-hover)] disabled:cursor-not-allowed disabled:opacity-60 omeu-focus ${
                compact ? 'h-[40px] text-[14px]' : 'h-[44px] sm:px-[24px] text-[15px]'
              }`}
            >
              <span className="whitespace-nowrap">
                {submitting ? 'Sending Brief…' : 'Send Project Brief'}
              </span>
            </button>
          </div>
        </form>
      )}
    </div>
  )
}

import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import blackHoleFooter from '../assets/black-hole-footer.svg'
import { LEGAL_POLICIES } from '../data/legalPolicies'
import { OMEU_CONTACT_EMAIL } from '../lib/calBooking'
import GoogleMeetIcon from './GoogleMeetIcon'
import BlurReveal from './BlurReveal'
import DissipatingDots from './DissipatingDots'

export default function FooterSection({
  isDark = false,
  onBookCall,
  onNavigateHomeSection,
  onOpenServicesPage,
  onOpenLegalPage,
}) {
  const prefersReducedMotion = useReducedMotion()
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OMEU_CONTACT_EMAIL)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 1800)
    } catch {
      window.location.href = `mailto:${OMEU_CONTACT_EMAIL}`
    }
  }

  return (
    <footer className="relative mt-14 flex min-h-[420px] flex-col justify-between overflow-hidden pt-[124px] sm:mt-24 sm:min-h-[590px] sm:pt-[210px] lg:mt-[160px] lg:pt-[235px]">
      {/* Interactive dot field across footer (forms "Omeu HQ", disperses, and reforms) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <DissipatingDots isDark={isDark} variant="footer" />
      </div>

      {/* Soft ambient radial halo behind spiral & headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[175px] h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:top-[320px] sm:h-[620px] sm:w-[620px]"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(132, 41, 52, 0.14) 0%, rgba(132, 41, 52, 0.03) 45%, transparent 72%)'
            : 'radial-gradient(circle, rgba(92, 29, 36, 0.07) 0%, rgba(92, 29, 36, 0.02) 45%, transparent 72%)',
        }}
      />

      {/* Reduced-opacity Black Hole spiral artwork behind footer CTA (600:2804) */}
      <div className="pointer-events-none absolute left-1/2 top-[28px] size-[390px] -translate-x-1/2 select-none opacity-35 sm:left-[calc(50%-0.5px)] sm:top-[3px] sm:h-[1043px] sm:w-[1043px]">
        <motion.img
          src={blackHoleFooter}
          alt=""
          aria-hidden="true"
          className="size-full max-w-none omeu-icon-tint"
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 64, ease: 'linear', repeat: Infinity }
          }
        />
      </div>

      {/* Soft bottom gradient fade so spiral & dots melt cleanly into the anchor strip */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[150px] sm:h-[190px]"
        style={{
          background:
            'linear-gradient(to top, var(--omeu-canvas) 22%, rgba(var(--omeu-canvas-rgb), 0.78) 60%, transparent 100%)',
        }}
      />

      {/* Centered Editorial CTA */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center px-5 pb-10 sm:px-6 sm:pb-24">
        <BlurReveal yOffset={22} blurAmount={14} className="flex w-full max-w-[752px] flex-col items-center gap-6 sm:gap-[32px]">
          <h2 className="font-playfair-display text-center text-[34px] leading-[1.05] tracking-[-0.04em] sm:text-[64px] sm:leading-[0.954] sm:tracking-[-0.06em] lg:text-[80px] font-normal text-[var(--omeu-deep)]">
            Got a Product or Idea That Needs Direction?
          </h2>

          <div className="flex flex-col items-center gap-3.5">
            <button
              type="button"
              onClick={() => onBookCall('Discovery Call', 'cal')}
              className="inline-flex h-[42px] sm:h-[44px] sm:min-w-[219px] shrink-0 items-center justify-center gap-[8px] rounded-[2px] bg-[var(--omeu-primary)] px-4 sm:px-[22px] py-[10px] sm:py-[12px] text-[14px] sm:text-[16px] font-normal tracking-[-0.04em] sm:tracking-[-0.06em] text-[var(--omeu-on-primary)] transition-colors hover:bg-[var(--omeu-primary-hover)] omeu-focus"
            >
              <span className="whitespace-nowrap">Book a Discovery Call</span>
              <GoogleMeetIcon dotVariant="dark" />
            </button>

            <button
              type="button"
              onClick={() => onBookCall('Discovery Call', 'brief')}
              className="group inline-flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-center text-[13px] sm:text-[14px] font-light tracking-[-0.02em] text-[var(--omeu-sec-800)] transition-colors hover:text-[var(--omeu-title)] omeu-focus"
            >
              <span>Prefer not to hop on a call?</span>
              <span className="font-normal text-[var(--omeu-title)] transition-transform group-hover:translate-x-0.5">
                Send an async brief →
              </span>
            </button>
          </div>
        </BlurReveal>
      </div>

      {/* Quiet Closing Anchor Bar — safe clearance above/left of Ask Omeu HQ across all viewports */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-6 lg:px-[60px]">
        <div className="flex flex-col gap-5 border-t border-[var(--omeu-border)] pt-5 pb-[88px] sm:py-7 sm:pr-[220px] lg:pr-[236px]">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1">
              <button
                type="button"
                onClick={() => onNavigateHomeSection?.('top')}
                className="font-playfair-wordmark text-[18px] font-bold text-[var(--omeu-title)] transition-opacity hover:opacity-80 omeu-focus"
              >
                O; HQ
              </button>
              <span className="text-[12px] sm:text-[12.5px] font-light tracking-[-0.01em] text-[var(--omeu-sec-800)]">
                © {new Date().getFullYear()} Omeu HQ · Product Strategy &amp; Design
              </span>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] sm:text-[13.5px] font-light tracking-[-0.02em] text-[var(--omeu-sec-900)]">
              <button
                type="button"
                onClick={() => onNavigateHomeSection?.('projects')}
                className="transition-colors hover:text-[var(--omeu-title)] omeu-focus"
              >
                Selected Projects
              </button>
              <button
                type="button"
                onClick={() => onOpenServicesPage?.()}
                className="transition-colors hover:text-[var(--omeu-title)] omeu-focus"
              >
                Services
              </button>
              <button
                type="button"
                onClick={() => onNavigateHomeSection?.('services')}
                className="transition-colors hover:text-[var(--omeu-title)] omeu-focus"
              >
                Pricing
              </button>
              <button
                type="button"
                onClick={() => onNavigateHomeSection?.('faq')}
                className="transition-colors hover:text-[var(--omeu-title)] omeu-focus"
              >
                FAQ
              </button>
            </nav>

            <div className="flex flex-wrap items-center gap-2.5 text-[13px]">
              <a
                href={`mailto:${OMEU_CONTACT_EMAIL}`}
                className="break-all font-normal tracking-[-0.01em] text-[var(--omeu-deep)] transition-colors hover:text-[var(--omeu-title)] omeu-focus"
              >
                {OMEU_CONTACT_EMAIL}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="rounded-[2px] bg-[var(--omeu-surface)] px-2 py-1 text-[11.5px] font-normal text-[var(--omeu-sec-900)] transition-colors hover:bg-[var(--omeu-blush)] hover:text-[var(--omeu-title)] omeu-focus"
              >
                {copiedEmail ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>

          <nav
            aria-label="Legal policies"
            className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-[var(--omeu-border)]/60 pt-4 text-[12px] font-light tracking-[-0.01em] text-[var(--omeu-sec-800)]"
          >
            {LEGAL_POLICIES.map((policy) => (
              <a
                key={policy.slug}
                href={policy.hash}
                onClick={(e) => {
                  e.preventDefault()
                  onOpenLegalPage?.(policy.slug)
                }}
                className="transition-colors hover:text-[var(--omeu-title)] omeu-focus"
              >
                {policy.navLabel}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}

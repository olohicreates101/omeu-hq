import { motion, useReducedMotion } from 'motion/react'
import blackHoleFooter from '../assets/black-hole-footer.svg'
import { OMEU_CONTACT_EMAIL } from '../lib/calBooking'
import GoogleMeetIcon from './GoogleMeetIcon'
import BlurReveal from './BlurReveal'
import DissipatingDots from './DissipatingDots'

const SOCIAL_LINKS = [
  {
    id: 'linkedin',
    label: 'Omeu HQ on LinkedIn',
    href: 'https://www.linkedin.com/company/omeuhq/',
  },
  {
    id: 'x',
    label: 'Omeu HQ on X',
    href: 'https://x.com/omeuhq',
  },
  {
    id: 'tiktok',
    label: 'Omeu HQ on TikTok',
    href: 'https://www.tiktok.com/@omeuhq?_r=1&_t=ZS-9CgqYBSqFEd',
  },
  {
    id: 'instagram',
    label: 'Omeu HQ on Instagram',
    href: 'https://www.instagram.com/omeuhq?cnvx=d2JmeGJwZHlwbHFx',
  },
]

function SocialIcon({ id }) {
  switch (id) {
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className="size-[16px]" fill="currentColor" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      )
    case 'x':
      return (
        <svg viewBox="0 0 24 24" className="size-[15px]" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      )
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" className="size-[15px]" fill="currentColor" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.34 0 .66.06.96.16V8.96a6.33 6.33 0 0 0-.96-.08A6.34 6.34 0 0 0 3.15 15.22 6.34 6.34 0 0 0 9.49 21.56a6.34 6.34 0 0 0 6.34-6.34V8.42a8.2 8.2 0 0 0 4.76 1.52V6.5a4.82 4.82 0 0 1-1-.19Z" />
        </svg>
      )
    case 'instagram':
    default:
      return (
        <svg viewBox="0 0 24 24" className="size-[16px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      )
  }
}

export default function FooterSection({
  isDark = false,
  onBookCall,
  onOpenLegalPage,
}) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <footer className="relative mt-14 overflow-hidden sm:mt-24 lg:mt-[160px]">
      {/* Main Editorial CTA + Morphing "Omeu HQ" Dot Stage */}
      <div className="relative flex min-h-[380px] flex-col justify-center overflow-hidden pt-[124px] pb-12 sm:min-h-[500px] sm:pt-[205px] sm:pb-24 lg:pt-[225px]">
        {/* Interactive dot field (forms "Omeu HQ", disperses, and reforms cleanly above headline) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <DissipatingDots isDark={isDark} variant="footer" />
        </div>

        {/* Soft ambient radial halo behind spiral & headline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[175px] h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:top-[300px] sm:h-[620px] sm:w-[620px]"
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

        {/* Soft bottom gradient fade so spiral & dots melt cleanly into the legal bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[130px] sm:h-[170px]"
          style={{
            background:
              'linear-gradient(to top, var(--omeu-canvas) 22%, rgba(var(--omeu-canvas-rgb), 0.78) 60%, transparent 100%)',
          }}
        />

        {/* Centered Editorial CTA */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center px-5 sm:px-6">
          <BlurReveal yOffset={22} blurAmount={14} className="flex w-full max-w-[752px] flex-col items-center gap-6 sm:gap-[32px]">
            <h2 className="font-playfair-display text-center text-[34px] leading-[1.05] tracking-[-0.04em] sm:text-[64px] sm:leading-[0.954] sm:tracking-[-0.06em] lg:text-[80px] font-normal text-[var(--omeu-deep)]">
              Got a Product or Idea That Needs Direction?
            </h2>

            <button
              type="button"
              onClick={() => onBookCall('Discovery Call', 'cal')}
              className="inline-flex h-[42px] sm:h-[44px] sm:min-w-[219px] shrink-0 items-center justify-center gap-[8px] rounded-[2px] bg-[var(--omeu-primary)] px-4 sm:px-[22px] py-[10px] sm:py-[12px] text-[14px] sm:text-[16px] font-normal tracking-[-0.04em] sm:tracking-[-0.06em] text-[var(--omeu-on-primary)] transition-colors hover:bg-[var(--omeu-primary-hover)] omeu-focus"
            >
              <span className="whitespace-nowrap">Book a Discovery Call</span>
              <GoogleMeetIcon dotVariant="dark" />
            </button>
          </BlurReveal>
        </div>
      </div>

      {/* Quiet Bottom Legal, Contact, Socials & Copyright Strip — cleared safely left/above Ask Omeu HQ */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-6 lg:px-[60px]">
        <div className="flex flex-col gap-4 border-t border-[var(--omeu-border)]/70 pt-4 pb-[88px] sm:py-5 sm:pr-[220px] lg:flex-row lg:items-center lg:justify-between lg:pr-[236px]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] font-light tracking-[-0.01em] text-[var(--omeu-sec-800)]">
            <span>© {new Date().getFullYear()} Omeu HQ</span>
            <span aria-hidden="true">·</span>
            <a
              href={`mailto:${OMEU_CONTACT_EMAIL}`}
              className="break-all transition-colors hover:text-[var(--omeu-title)] omeu-focus"
            >
              {OMEU_CONTACT_EMAIL}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <nav aria-label="Social media" className="flex items-center gap-2">
              {SOCIAL_LINKS.map((social) => (
                <motion.a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : {
                          rotate: [0, -10, 10, -6, 6, 0],
                          scale: 1.12,
                          transition: { duration: 0.45, ease: 'easeInOut' },
                        }
                  }
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                  className="inline-flex size-[32px] items-center justify-center rounded-[2px] border border-[var(--omeu-border)] bg-[var(--omeu-surface)] text-[var(--omeu-sec-900)] transition-all duration-200 hover:border-[var(--omeu-primary)] hover:bg-[var(--omeu-blush)] hover:text-[var(--omeu-title)] hover:shadow-[0_0_16px_rgba(155,52,64,0.45)] omeu-focus"
                >
                  <SocialIcon id={social.id} />
                </motion.a>
              ))}
            </nav>

            <a
              href="#/legal/privacy-policy"
              onClick={(e) => {
                e.preventDefault()
                onOpenLegalPage?.('privacy-policy')
              }}
              className="w-fit text-[12px] font-light tracking-[-0.01em] text-[var(--omeu-sec-800)] transition-colors hover:text-[var(--omeu-title)] omeu-focus"
            >
              Legal Policies
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ShaderFill } from '@figma/expressive-components'
import GoogleMeetIcon from '../GoogleMeetIcon'
import BlurReveal from '../BlurReveal'
import ServiceNoiseOverlay from '../ServiceNoiseOverlay'
import {
  PARTNERSHIP_WATER_SHADER,
  PARTNERSHIP_WATER_SHADER_STATIC,
} from '../../lib/custom-effects/waterCausticShader'
import NotchBadge from './NotchBadge'
import ChecklistItem from './ChecklistItem'
import CurrencyPullCord from './CurrencyPullCord'
import { PricingCursorGlowOverlay, usePricingCursorGlow } from './PricingCardGlow'

/**
 * Full-width engagement card matching Figma nodes 646:4145 (Product Partnership, 1136x382)
 * and 590:2385 (Strategic Consultation, 1133x320).
 */
export default function WideTierCard({
  tier,
  currency = 'usd',
  onToggleCurrency,
  variant = 'light',
  onBookCall,
}) {
  const isFeatured = variant === 'featured'
  const isNgn = currency === 'ngn'
  const activePrice = isNgn ? tier.ngnPrice : tier.price
  const prefersReducedMotion = useReducedMotion()
  const { cardRef, hovered, pointerHandlers } = usePricingCursorGlow()
  const activeShader = prefersReducedMotion
    ? PARTNERSHIP_WATER_SHADER_STATIC
    : PARTNERSHIP_WATER_SHADER

  const content = (
    <article
      ref={cardRef}
      id={`tier-${tier.id}`}
      {...pointerHandlers}
      className={`relative px-5 pb-9 pt-[72px] sm:px-[70px] sm:pb-[48px] sm:pt-[76px] lg:pt-0 lg:pb-0 transition-colors ${
        isFeatured
          ? 'min-h-[382px] overflow-hidden border-b border-[var(--omeu-canvas)]'
          : 'min-h-[320px] bg-[var(--omeu-surface)]'
      }`}
      style={
        isFeatured
          ? {
              background:
                'radial-gradient(circle at 50% 47%, rgba(107, 26, 42, 0.92) 0%, rgba(145, 108, 113, 0.94) 68%, rgba(167, 142, 145, 0.96) 100%)',
            }
          : undefined
      }
    >
      {isFeatured && (
        <>
          <ShaderFill
            shader={activeShader}
            className="pointer-events-none absolute inset-0 size-full"
          />
          <ServiceNoiseOverlay />
        </>
      )}

      <PricingCursorGlowOverlay hovered={hovered} featured={isFeatured} />

      <CurrencyPullCord
        currency={currency}
        onToggle={onToggleCurrency}
        variant={isFeatured ? 'featured' : 'light'}
        className="absolute left-[14px] top-0 z-20 sm:left-[36px]"
      />

      <NotchBadge
        label={tier.badge}
        icon={tier.icon}
        align="center"
        widthClass={isFeatured ? 'w-[200px]' : 'w-[202px]'}
      />

      {isFeatured ? (
        <BlurReveal yOffset={16} blurAmount={10}>
          <div className="relative z-10 flex flex-col justify-between gap-10 lg:flex-row lg:items-start lg:gap-[183px]">
            {/* Left copy + CTA block (starts at y=88 inside Figma 646:4145) */}
            <div className="w-full max-w-[431px] space-y-[32px] lg:pt-[88px] lg:pb-[48px]">
              <div className="space-y-[16px] font-light leading-[1.268] tracking-[-0.06em]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={currency}
                    initial={{ opacity: 0, y: -6, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: 6, filter: 'blur(4px)' }}
                    transition={{ duration: 0.2 }}
                    className="space-y-1"
                  >
                    <p className="text-[24px] text-[#fdfbf7]">{activePrice}</p>
                    {isNgn && tier.ngnNote && (
                      <p className="text-[13px] tracking-[-0.02em] text-[#fdfbf7]/80">
                        {tier.ngnNote}
                      </p>
                    )}
                  </motion.div>
                </AnimatePresence>
                <p className="text-[18px] sm:text-[20px] text-[#fefefd]">{tier.description}</p>
              </div>

              <button
                type="button"
                onClick={() => onBookCall(tier.badge)}
                className="inline-flex h-[42px] sm:h-[44px] sm:min-w-[250px] items-center justify-center gap-[8px] rounded-[2px] bg-[#fdfbf7] px-4 sm:px-[22px] py-[10px] sm:py-[12px] text-[14px] sm:text-[16px] font-normal tracking-[-0.06em] text-[#5c1d24] transition-colors hover:bg-[#efe8e9] omeu-focus"
              >
                <span className="whitespace-nowrap">{tier.cta}</span>
                <GoogleMeetIcon dotVariant="light" />
              </button>
            </div>

            {/* Right checklist block (starts at y=64 on Partnership) */}
            <ul className="w-full max-w-[381px] space-y-4 sm:space-y-[24px] lg:pt-[64px] lg:pb-[48px]">
              {tier.features.map((feature) => (
                <ChecklistItem key={feature} text={feature} tone="light" />
              ))}
            </ul>
          </div>
        </BlurReveal>
      ) : (
        <div className="relative z-10 flex flex-col justify-between gap-10 lg:flex-row lg:items-start lg:gap-[183px]">
          {/* Left copy + CTA block (starts at y=88 inside Figma 590:2385) */}
          <div className="w-full max-w-[431px] space-y-[32px] lg:pt-[88px] lg:pb-[48px]">
            <div className="space-y-[16px] font-light leading-[1.268] tracking-[-0.06em] text-[var(--omeu-sec-900)]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={currency}
                  initial={{ opacity: 0, y: -6, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: 6, filter: 'blur(4px)' }}
                  transition={{ duration: 0.2 }}
                  className="text-[24px]"
                >
                  {activePrice}
                </motion.p>
              </AnimatePresence>
              <p className="text-[18px] sm:text-[20px]">{tier.description}</p>
            </div>

            <button
              type="button"
              onClick={() => onBookCall(tier.badge)}
              className="inline-flex h-[42px] sm:h-[44px] sm:min-w-[209px] items-center justify-center gap-[8px] rounded-[2px] bg-[var(--omeu-primary)] px-4 sm:px-[22px] py-[10px] sm:py-[12px] text-[14px] sm:text-[16px] font-normal tracking-[-0.06em] text-[var(--omeu-on-primary)] transition-colors hover:bg-[var(--omeu-primary-hover)] omeu-focus"
            >
              <span className="whitespace-nowrap">{tier.cta}</span>
              <GoogleMeetIcon dotVariant="dark" />
            </button>
          </div>

          {/* Right checklist block (starts at y=103 on Consultation) */}
          <ul className="w-full max-w-[381px] space-y-4 sm:space-y-[24px] lg:pt-[103px] lg:pb-[48px]">
            {tier.features.map((feature) => (
              <ChecklistItem key={feature} text={feature} tone="ink" />
            ))}
          </ul>
        </div>
      )}
    </article>
  )

  return isFeatured ? content : (
    <BlurReveal yOffset={22} blurAmount={14}>
      {content}
    </BlurReveal>
  )
}

import { AnimatePresence, motion } from 'motion/react'
import GoogleMeetIcon from '../GoogleMeetIcon'
import BlurReveal from '../BlurReveal'
import NotchBadge from './NotchBadge'
import ChecklistItem from './ChecklistItem'
import CurrencyPullCord from './CurrencyPullCord'
import { PricingCursorGlowOverlay, usePricingCursorGlow } from './PricingCardGlow'

/**
 * Two-column engagement card matching Figma nodes 585:2067, 585:2136, 585:2198, and 590:2262.
 */
export default function TierCard({
  tier,
  currency = 'usd',
  onToggleCurrency,
  onBookCall,
  minHeightClass = 'min-h-[511px]',
}) {
  const { cardRef, hovered, pointerHandlers } = usePricingCursorGlow()
  const isNgn = currency === 'ngn'
  const activePrice = isNgn ? tier.ngnPrice : tier.price

  return (
    <BlurReveal yOffset={22} blurAmount={14}>
      <article
        ref={cardRef}
        id={`tier-${tier.id}`}
        {...pointerHandlers}
        className={`relative flex flex-col justify-between bg-[var(--omeu-surface)] px-5 pb-8 pt-[68px] sm:px-[33px] sm:pb-[44px] sm:pt-[77px] transition-colors ${minHeightClass}`}
      >
        <PricingCursorGlowOverlay hovered={hovered} />
        <CurrencyPullCord
          currency={currency}
          onToggle={onToggleCurrency}
          className="absolute left-[20px] top-0 z-20 sm:left-[33px]"
        />
        <NotchBadge label={tier.badge} icon={tier.icon} align="right" />

        <div className="relative z-10">
          <div className="max-w-[431px] space-y-[14px] sm:space-y-[16px] font-light leading-[1.268] tracking-[-0.04em]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={currency}
                initial={{ opacity: 0, y: -6, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: 6, filter: 'blur(4px)' }}
                transition={{ duration: 0.2 }}
                className="text-[22px] sm:text-[24px] text-[var(--omeu-title)]"
              >
                {activePrice}
              </motion.p>
            </AnimatePresence>
            <p className="text-[16px] sm:text-[20px] text-[var(--omeu-sec-800)]">
              {tier.description}
            </p>
          </div>

          <ul className="mt-7 sm:mt-[44px] space-y-4 sm:space-y-[24px]">
            {tier.features.map((feature) => (
              <ChecklistItem key={feature} text={feature} tone="muted" />
            ))}
          </ul>
        </div>

        <div className="relative z-10 mt-8 sm:mt-[44px]">
          <button
            type="button"
            onClick={() => onBookCall(tier.badge)}
            className="inline-flex h-[42px] sm:h-[44px] items-center justify-center gap-[8px] rounded-[2px] bg-[var(--omeu-primary)] px-4 sm:px-[22px] py-[10px] sm:py-[12px] text-[14px] sm:text-[16px] font-normal tracking-[-0.04em] text-[var(--omeu-on-primary)] transition-colors hover:bg-[var(--omeu-primary-hover)] omeu-focus"
          >
            <span className="whitespace-nowrap">{tier.cta}</span>
            <GoogleMeetIcon dotVariant="dark" />
          </button>
        </div>
      </article>
    </BlurReveal>
  )
}

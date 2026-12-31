import { PRICING_TIERS } from '../data/omeuData'
import BlurReveal from './BlurReveal'
import CurrencyPullCord from './pricing/CurrencyPullCord'
import TierCard from './pricing/TierCard'
import WideTierCard from './pricing/WideTierCard'

export default function PricingSection({
  currency = 'usd',
  onChangeCurrency,
  onBookCall,
  onOpenLegalPage,
}) {
  const audits = PRICING_TIERS.find((t) => t.id === 'audits')
  const discovery = PRICING_TIERS.find((t) => t.id === 'discovery')
  const design = PRICING_TIERS.find((t) => t.id === 'design')
  const redesign = PRICING_TIERS.find((t) => t.id === 'redesign')
  const partnership = PRICING_TIERS.find((t) => t.id === 'partnership')
  const consultation = PRICING_TIERS.find((t) => t.id === 'consultation')

  const isNgn = currency === 'ngn'
  const toggleCurrency = () => onChangeCurrency?.((prev) => (prev === 'usd' ? 'ngn' : 'usd'))

  return (
    <section id="services" className="mx-auto max-w-[1440px] px-5 pt-20 sm:px-6 sm:pt-28 lg:px-[60px] lg:pt-[180px]">
      {/* Section Heading matching Figma node 584:2030 */}
      <BlurReveal yOffset={20} blurAmount={14} className="ml-auto max-w-[807px] space-y-[18px] sm:space-y-[24px]">
        <h2 className="font-playfair-display text-[38px] sm:text-[64px] lg:text-[80px] font-normal lowercase leading-[1.05] tracking-[-0.06em] text-[var(--omeu-deep)] lg:whitespace-nowrap">
          clear scope. partnerships.
        </h2>
        <p className="max-w-[661px] text-[16px] sm:text-[20px] font-light leading-[1.3] sm:leading-[1.268] tracking-[-0.05em] sm:tracking-[-0.06em] text-[var(--omeu-sec-900)]">
          Explore our services and find the right support for your product. From focused audits to end-to-end product design, we offer engagements shaped around your needs.
        </p>
      </BlurReveal>

      {/* Single Minimal Currency Pull-Line Rail above Pricing Grid */}
      <div className="relative mt-10 sm:mt-[56px] lg:mt-[84px] border-t border-[var(--omeu-border)] pt-3.5 pb-6 sm:pb-8 flex items-start justify-between gap-4">
        <p className="text-[12.5px] sm:text-[13.5px] font-light tracking-[-0.02em] text-[var(--omeu-sec-800)]">
          Rate card:{' '}
          <span className="font-normal text-[var(--omeu-title)]">
            {isNgn ? 'Nigerian Market (₦ NGN)' : 'International ($ USD)'}
          </span>
          <span className="hidden sm:inline"> · Pull cord to switch</span>
        </p>

        <CurrencyPullCord
          currency={currency}
          onToggle={toggleCurrency}
          className="absolute right-1 top-0 z-20 sm:right-4"
        />
      </div>

      {/* 2-Column Grid matching Figma 643:3376 */}
      <div className="mt-4 sm:mt-6 grid grid-cols-1 gap-7 sm:gap-[36px] lg:grid-cols-2 lg:gap-[64px] items-start">
        <div className="flex flex-col gap-7 sm:gap-[46px] lg:gap-[65px]">
          <TierCard
            tier={audits}
            currency={currency}
            onBookCall={onBookCall}
            minHeightClass="lg:min-h-[511px]"
          />
          <TierCard
            tier={design}
            currency={currency}
            onBookCall={onBookCall}
            minHeightClass="lg:min-h-[635px]"
          />
        </div>

        <div className="flex flex-col gap-7 sm:gap-[46px] lg:gap-[64px]">
          <TierCard
            tier={discovery}
            currency={currency}
            onBookCall={onBookCall}
            minHeightClass="lg:min-h-[629px]"
          />
          <TierCard
            tier={redesign}
            currency={currency}
            onBookCall={onBookCall}
            minHeightClass="lg:min-h-[578px]"
          />
        </div>
      </div>

      {/* Wide Cards: Product Partnership (646:4145) & Strategic Consultation (590:2385) */}
      <div className="mx-auto mt-7 sm:mt-[46px] lg:mt-[64px] max-w-[1136px] space-y-7 sm:space-y-[46px] lg:space-y-[64px]">
        <WideTierCard
          tier={partnership}
          currency={currency}
          variant="featured"
          onBookCall={onBookCall}
        />
        <WideTierCard
          tier={consultation}
          currency={currency}
          variant="light"
          onBookCall={onBookCall}
        />

        <p className="pt-1 text-[12.5px] sm:text-[13.5px] font-light leading-[1.5] tracking-[-0.02em] text-[var(--omeu-sec-800)]">
          <span className="font-normal text-[var(--omeu-title)]">Pricing policy:</span>{' '}
          Rates are determined by your business market (Nigerian Market ₦ vs. International USD $), not nationality or preferred payment currency. Alternative-currency payments use the agreed prevailing exchange rate stated on your invoice.{' '}
          {onOpenLegalPage && (
            <a
              href="#/legal/pricing-policy"
              onClick={(e) => {
                e.preventDefault()
                onOpenLegalPage('pricing-policy')
              }}
              className="inline-flex items-center gap-1 font-normal text-[var(--omeu-title)] underline decoration-[var(--omeu-pri-200)] underline-offset-4 transition-colors hover:text-[var(--omeu-primary)] omeu-focus"
            >
              Read full Pricing Policy →
            </a>
          )}
        </p>
      </div>
    </section>
  )
}

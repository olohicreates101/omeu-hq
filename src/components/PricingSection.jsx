import { PRICING_TIERS } from '../data/omeuData'
import BlurReveal from './BlurReveal'
import TierCard from './pricing/TierCard'
import WideTierCard from './pricing/WideTierCard'

export default function PricingSection({ currency = 'usd', onChangeCurrency, onBookCall }) {
  const audits = PRICING_TIERS.find((t) => t.id === 'audits')
  const discovery = PRICING_TIERS.find((t) => t.id === 'discovery')
  const design = PRICING_TIERS.find((t) => t.id === 'design')
  const redesign = PRICING_TIERS.find((t) => t.id === 'redesign')
  const partnership = PRICING_TIERS.find((t) => t.id === 'partnership')
  const consultation = PRICING_TIERS.find((t) => t.id === 'consultation')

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

        {/* Currency Switcher + Pull-Cord Hint */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <div
            role="group"
            aria-label="Pricing currency"
            className="inline-flex items-center rounded-[2px] border border-[var(--omeu-border)] bg-[var(--omeu-surface-elevated)] p-0.5 text-[13px]"
          >
            {[
              { id: 'usd', label: '$ USD' },
              { id: 'ngn', label: '₦ NGN' },
            ].map((option) => {
              const isActive = currency === option.id
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onChangeCurrency?.(option.id)}
                  className={`rounded-[2px] px-3 py-1 transition-colors omeu-focus ${
                    isActive
                      ? 'bg-[var(--omeu-primary)] font-medium text-[var(--omeu-on-primary)]'
                      : 'font-light text-[var(--omeu-sec-900)] hover:text-[var(--omeu-title)]'
                  }`}
                >
                  {option.label}
                </button>
              )
            })}
          </div>
          <span className="text-[12.5px] font-light tracking-[-0.02em] text-[var(--omeu-sec-800)]">
            Pull any card cord to switch currency · Priced by business market
          </span>
        </div>
      </BlurReveal>

      {/* 2-Column Grid matching Figma 643:3376 */}
      <div className="mt-10 sm:mt-[64px] lg:mt-[100px] grid grid-cols-1 gap-7 sm:gap-[36px] lg:grid-cols-2 lg:gap-[64px] items-start">
        <div className="flex flex-col gap-7 sm:gap-[46px] lg:gap-[65px]">
          <TierCard
            tier={audits}
            currency={currency}
            onToggleCurrency={toggleCurrency}
            onBookCall={onBookCall}
            minHeightClass="lg:min-h-[511px]"
          />
          <TierCard
            tier={design}
            currency={currency}
            onToggleCurrency={toggleCurrency}
            onBookCall={onBookCall}
            minHeightClass="lg:min-h-[635px]"
          />
        </div>

        <div className="flex flex-col gap-7 sm:gap-[46px] lg:gap-[64px]">
          <TierCard
            tier={discovery}
            currency={currency}
            onToggleCurrency={toggleCurrency}
            onBookCall={onBookCall}
            minHeightClass="lg:min-h-[629px]"
          />
          <TierCard
            tier={redesign}
            currency={currency}
            onToggleCurrency={toggleCurrency}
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
          onToggleCurrency={toggleCurrency}
          variant="featured"
          onBookCall={onBookCall}
        />
        <WideTierCard
          tier={consultation}
          currency={currency}
          onToggleCurrency={toggleCurrency}
          variant="light"
          onBookCall={onBookCall}
        />

        <p className="pt-1 text-[12.5px] sm:text-[13.5px] font-light leading-[1.5] tracking-[-0.02em] text-[var(--omeu-sec-800)]">
          <span className="font-normal text-[var(--omeu-title)]">Pricing policy:</span>{' '}
          Rates are determined by your business market (Nigerian Market ₦ vs. International USD $), not nationality or preferred payment currency. Alternative-currency payments use the agreed prevailing exchange rate stated on your invoice.
        </p>
      </div>
    </section>
  )
}

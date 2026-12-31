import arrowLeft from '../assets/services/arrow-left.svg'
import { SERVICES_PAGE_ITEMS } from '../data/omeuData'
import BlurReveal from './BlurReveal'
import ServiceShaderCard from './services/ServiceShaderCard'

export default function ServicesPage({
  currency = 'usd',
  onChangeCurrency,
  onBackHome,
  onBookCall,
}) {
  const audits = SERVICES_PAGE_ITEMS.find((s) => s.id === 'audits')
  const discovery = SERVICES_PAGE_ITEMS.find((s) => s.id === 'discovery')

  return (
    <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-9 sm:px-6 sm:pb-20 sm:pt-[57px] lg:px-[61px]">
      <BlurReveal immediate delay={0.04} yOffset={12} blurAmount={10}>
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-[8px] text-[16px] font-light leading-normal tracking-[-0.06em] text-[var(--omeu-sec-800)] transition-colors hover:text-[var(--omeu-title)] omeu-focus"
        >
          <img src={arrowLeft} alt="" className="size-[16px] shrink-0 omeu-icon-tint" />
          <span>Back to home</span>
        </button>
      </BlurReveal>

      <BlurReveal immediate delay={0.12} yOffset={16} blurAmount={12} className="mt-7 sm:mt-[37px] flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-[454px] space-y-[18px] sm:space-y-[24px]">
          <h1 className="font-playfair-display text-[44px] sm:text-[72px] lg:text-[80px] font-normal leading-[1.1] lg:leading-[1.27] tracking-[-0.04em] sm:tracking-[-0.06em] text-[var(--omeu-deep)]">
            Services
          </h1>
          <p className="text-[16px] sm:text-[20px] font-light leading-[1.268] tracking-[-0.06em] text-[var(--omeu-sec-800)]">
            The expertise to understand, build and improve digital products
          </p>
        </div>

        <div
          role="group"
          aria-label="Services currency"
          className="inline-flex w-fit items-center rounded-[2px] border border-[var(--omeu-border)] bg-[var(--omeu-surface-elevated)] p-0.5 text-[13px]"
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
      </BlurReveal>

      <div className="mt-10 sm:mt-[58px] flex flex-wrap items-start gap-8 sm:gap-[36px] lg:gap-[64px]">
        {audits && (
          <BlurReveal immediate delay={0.16} yOffset={20} blurAmount={14} className="w-full max-w-[512px]">
            <ServiceShaderCard
              item={audits}
              visualType="audits"
              currency={currency}
              onBookCall={onBookCall}
            />
          </BlurReveal>
        )}

        {discovery && (
          <BlurReveal immediate delay={0.22} yOffset={20} blurAmount={14} className="w-full max-w-[512px]">
            <ServiceShaderCard
              item={discovery}
              visualType="discovery"
              currency={currency}
              onBookCall={onBookCall}
            />
          </BlurReveal>
        )}
      </div>
    </section>
  )
}

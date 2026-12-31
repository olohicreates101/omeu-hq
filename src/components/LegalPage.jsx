import arrowLeft from '../assets/services/arrow-left.svg'
import { LEGAL_POLICIES } from '../data/legalPolicies'
import BlurReveal from './BlurReveal'

function PolicyBlock({ block }) {
  if (block.type === 'subheading') {
    return (
      <h3 className="pt-2 text-[15px] sm:text-[16px] font-medium tracking-[-0.02em] text-[var(--omeu-deep)]">
        {block.text}
      </h3>
    )
  }

  if (block.type === 'list') {
    return (
      <ul className="list-disc space-y-2 pl-5 text-[15px] sm:text-[16px] font-light leading-[1.6] tracking-[-0.01em] text-[var(--omeu-sec-900)] marker:text-[var(--omeu-pri-300)]">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    )
  }

  if (block.type === 'contact') {
    return (
      <div className="space-y-1.5 rounded-[2px] border border-[var(--omeu-border)] bg-[var(--omeu-surface)] p-4 text-[14.5px] sm:text-[15px] font-light text-[var(--omeu-sec-900)]">
        {block.lines.map((line, i) => (
          <p key={`${line.label}-${i}`}>
            <span className={line.bold ? 'font-medium text-[var(--omeu-title)]' : 'font-normal text-[var(--omeu-deep)]'}>
              {line.label}
            </span>
            {line.value && ' '}
            {line.href ? (
              <a
                href={line.href}
                target={line.href.startsWith('http') ? '_blank' : undefined}
                rel={line.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="text-[var(--omeu-title)] underline decoration-[var(--omeu-pri-200)] underline-offset-4 transition-colors hover:text-[var(--omeu-primary)] omeu-focus"
              >
                {line.value}
              </a>
            ) : (
              line.value
            )}
          </p>
        ))}
      </div>
    )
  }

  return (
    <p className="text-[15px] sm:text-[16px] font-light leading-[1.65] tracking-[-0.01em] text-[var(--omeu-sec-900)]">
      {block.text}
    </p>
  )
}

export default function LegalPage({
  activeSlug = 'privacy-policy',
  onSelectPolicy,
  onBackHome,
  onViewPricing,
}) {
  const policy =
    LEGAL_POLICIES.find((item) => item.slug === activeSlug) || LEGAL_POLICIES[0]

  return (
    <section className="mx-auto max-w-[1440px] px-5 pb-20 pt-9 sm:px-6 sm:pb-24 sm:pt-[57px] lg:px-[61px]">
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

      <div className="mt-8 sm:mt-[42px] grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr] lg:gap-[72px] items-start">
        {/* Legal Document Switcher */}
        <aside aria-label="Legal documents" className="lg:sticky lg:top-[96px]">
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--omeu-sec-800)]">
            Legal
          </p>
          <nav className="flex flex-wrap gap-1.5 lg:flex-col lg:gap-1">
            {LEGAL_POLICIES.map((item) => {
              const isActive = item.slug === policy.slug
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => onSelectPolicy(item.slug)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-[2px] px-3 py-2 text-left text-[13.5px] sm:text-[14px] tracking-[-0.02em] transition-colors omeu-focus ${
                    isActive
                      ? 'bg-[var(--omeu-primary)] font-medium text-[var(--omeu-on-primary)]'
                      : 'bg-[var(--omeu-surface)] font-light text-[var(--omeu-sec-900)] hover:bg-[var(--omeu-blush)] hover:text-[var(--omeu-title)] lg:bg-transparent'
                  }`}
                >
                  {item.navLabel}
                </button>
              )
            })}
          </nav>

          {policy.slug === 'pricing-policy' && (
            <button
              type="button"
              onClick={onViewPricing}
              className="mt-5 hidden lg:inline-flex items-center gap-1.5 text-[13px] font-normal text-[var(--omeu-title)] underline underline-offset-4 hover:text-[var(--omeu-primary)] omeu-focus"
            >
              <span>View Pricing Grid</span>
              <span aria-hidden="true">↗</span>
            </button>
          )}
        </aside>

        {/* Active Policy Article */}
        <article className="max-w-[740px]">
          <BlurReveal immediate delay={0.08} yOffset={16} blurAmount={12}>
            <p className="text-[12px] font-normal uppercase tracking-[0.14em] text-[var(--omeu-pri-300)]">
              Last Updated: {policy.lastUpdated}
            </p>
            <h1 className="mt-2 font-playfair-display text-[36px] sm:text-[54px] lg:text-[62px] font-normal leading-[1.06] tracking-[-0.04em] text-[var(--omeu-deep)]">
              {policy.title}
            </h1>

            <div className="mt-6 space-y-3 border-b border-[var(--omeu-border)] pb-7">
              {policy.intro.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-[16px] sm:text-[18px] font-light leading-[1.55] tracking-[-0.02em] text-[var(--omeu-sec-900)]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </BlurReveal>

          <div className="mt-8 space-y-9">
            {policy.sections.map((section) => (
              <section key={section.heading} className="space-y-3.5">
                <h2 className="font-playfair-display text-[22px] sm:text-[26px] font-normal leading-[1.2] tracking-[-0.03em] text-[var(--omeu-title)]">
                  {section.heading}
                </h2>
                <div className="space-y-3">
                  {section.blocks.map((block, index) => (
                    <PolicyBlock key={`${section.heading}-${index}`} block={block} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>
      </div>
    </section>
  )
}

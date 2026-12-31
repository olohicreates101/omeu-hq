import BlurReveal from './BlurReveal'

export default function ManifestoSection() {
  return (
    <section id="insights" className="mx-auto max-w-[1440px] px-5 pt-20 sm:px-6 sm:pt-28 lg:pt-[180px]">
      <div className="mx-auto max-w-[397px] space-y-6 sm:space-y-8 text-center text-[16px] sm:text-[20px] leading-[1.35] sm:leading-[1.32] tracking-[-0.05em] sm:tracking-[-0.06em] text-[var(--omeu-sec-900)]">
        <BlurReveal delay={0.04} yOffset={16} blurAmount={14}>
          <div>
            <p className="font-light">Building a product is easier than ever.</p>
            <p className="font-light">
              But knowing what to build, who to build it for and what deserves your attention is a different challenge.
            </p>
          </div>
        </BlurReveal>

        <BlurReveal delay={0.08} yOffset={16} blurAmount={14}>
          <p className="font-medium text-[var(--omeu-deep)]">
            Many products struggle not because of poor execution, but because of unclear decisions.
          </p>
        </BlurReveal>

        <BlurReveal delay={0.12} yOffset={16} blurAmount={14}>
          <p className="font-light">
            Ideas move forward without validation. Resources are spent solving the wrong problems. And products gradually lose direction.
          </p>
        </BlurReveal>

        <BlurReveal delay={0.16} yOffset={16} blurAmount={14}>
          <p className="font-light">
            Because building a successful product isn&apos;t just about what it can do.{' '}
            <span className="font-medium text-[var(--omeu-deep)]">
              It&apos;s about making the right decisions at every stage.
            </span>
          </p>
        </BlurReveal>

        <BlurReveal delay={0.2} yOffset={16} blurAmount={14}>
          <div>
            <p className="font-light">
              That&apos;s where <span className="font-medium text-[var(--omeu-deep)]">Omeu HQ</span> comes in.
            </p>
            <p className="font-light">
              We&apos;re a product strategy and design consultancy helping founders make better product decisions through research, strategy, user experience and design.
            </p>
          </div>
        </BlurReveal>
      </div>
    </section>
  )
}

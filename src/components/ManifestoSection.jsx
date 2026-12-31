import BlurReveal from './BlurReveal'

const TONE_CLASSES = {
  sky: 'border-sky-500/30 bg-sky-500/10 text-sky-700 dark:border-sky-400/35 dark:bg-sky-400/15 dark:text-sky-300',
  violet:
    'border-violet-500/30 bg-violet-500/10 text-violet-700 dark:border-violet-400/35 dark:bg-violet-400/15 dark:text-violet-300',
  rose: 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:border-rose-400/35 dark:bg-rose-400/15 dark:text-rose-300',
  amber:
    'border-amber-500/30 bg-amber-500/10 text-amber-800 dark:border-amber-400/35 dark:bg-amber-400/15 dark:text-amber-300',
  emerald:
    'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/35 dark:bg-emerald-400/15 dark:text-emerald-300',
}

function ManifestoIcon({ name }) {
  const shared = {
    viewBox: '0 0 24 24',
    className: 'size-[13px] sm:size-[14px] shrink-0',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.9,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }

  switch (name) {
    case 'check':
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="9" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      )
    case 'compass':
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="9" />
          <polygon points="15.5 8.5 13.8 13.8 8.5 15.5 10.2 10.2 15.5 8.5" />
        </svg>
      )
    case 'search':
      return (
        <svg {...shared}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      )
    case 'spark':
      return (
        <svg {...shared}>
          <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
        </svg>
      )
    case 'pen':
    default:
      return (
        <svg {...shared}>
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
      )
  }
}

function InlinePill({ icon, label, tone }) {
  return (
    <span
      className={`mx-0.5 inline-flex items-center gap-1.5 rounded-[2px] border px-2 py-0.5 align-middle text-[13.5px] sm:text-[15px] font-medium leading-[1.25] tracking-[-0.02em] translate-y-[-1px] transition-transform duration-200 hover:-translate-y-[2px] ${TONE_CLASSES[tone]}`}
    >
      <ManifestoIcon name={icon} />
      <span>{label}</span>
    </span>
  )
}

export default function ManifestoSection() {
  return (
    <section id="insights" className="mx-auto max-w-[1440px] px-5 pt-20 sm:px-6 sm:pt-28 lg:pt-[180px]">
      <div className="mx-auto max-w-[440px] space-y-6 sm:space-y-8 text-center text-[16px] sm:text-[20px] leading-[1.45] sm:leading-[1.42] tracking-[-0.04em] sm:tracking-[-0.05em] text-[var(--omeu-sec-900)]">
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
            Ideas move forward without <InlinePill icon="check" label="validation" tone="emerald" />. Resources are spent solving the wrong problems. And products gradually lose <InlinePill icon="compass" label="direction" tone="violet" />.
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
            <p className="mt-1 font-light leading-[1.6] sm:leading-[1.55]">
              We&apos;re a product strategy and design consultancy helping founders make better product decisions through{' '}
              <InlinePill icon="search" label="research" tone="sky" />,{' '}
              <InlinePill icon="compass" label="strategy" tone="violet" />,{' '}
              <InlinePill icon="spark" label="user experience" tone="amber" /> and{' '}
              <InlinePill icon="pen" label="design" tone="rose" />.
            </p>
          </div>
        </BlurReveal>
      </div>
    </section>
  )
}

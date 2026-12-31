import { motion, useReducedMotion } from 'motion/react'
import mouseIcon from '../assets/mouse.svg'
import blackHoleHero from '../assets/black-hole-hero.svg'
import magniferMuted from '../assets/magnifer-rounded-muted.svg'
import { HERO_SERVICES } from '../data/omeuData'
import GoogleMeetIcon from './GoogleMeetIcon'
import BlurReveal from './BlurReveal'
import DissipatingDots from './DissipatingDots'

export default function HeroSection({
  isDark = false,
  selectedServiceId,
  onSelectService,
  onExploreWork,
  onBookCall,
}) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="top" className="relative overflow-hidden">
      <DissipatingDots isDark={isDark} variant="hero" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pb-4 pt-9 sm:px-6 sm:pt-[57px] lg:px-[61px]">
        {/* Spiral Interactive Service Selector (501:1218) */}
        <div className="mx-auto flex w-full max-w-[558px] flex-col items-center gap-[32px] sm:gap-[56px]">
          <BlurReveal immediate delay={0.05} yOffset={10} blurAmount={10}>
            <div className="flex items-center gap-[8px]">
              <img src={mouseIcon} alt="" className="size-[20px] sm:size-[24px] shrink-0 omeu-icon-tint" />
              <p className="text-center text-[15px] sm:text-[20px] font-light leading-normal tracking-[-0.06em] text-[var(--omeu-sec-900)]">
                Select a service to explore what we do
              </p>
            </div>
          </BlurReveal>

          {/* Orbital interactive spiral layout preserved across mobile and desktop (558x488 scaled proportionally) */}
          <BlurReveal
            immediate
            delay={0.14}
            yOffset={14}
            blurAmount={12}
            className="relative mx-auto h-[275px] w-[314px] min-[390px]:h-[304px] min-[390px]:w-[348px] min-[460px]:h-[366px] min-[460px]:w-[418px] sm:h-[488px] sm:w-[558px]"
          >
            <div className="relative h-[488px] w-[558px] origin-top-left scale-[0.562] min-[390px]:scale-[0.623] min-[460px]:scale-[0.75] sm:scale-100">
              <div className="pointer-events-none absolute left-[calc(50%+35px)] top-0 size-[488px] -translate-x-1/2 select-none">
                <motion.img
                  src={blackHoleHero}
                  alt="Omeu HQ orbital service spiral"
                  className="size-full omeu-icon-tint"
                  animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : { duration: 28, ease: 'linear', repeat: Infinity }
                  }
                />
              </div>

              {HERO_SERVICES.map((service) => {
                const isActive = selectedServiceId === service.id
                return (
                  <motion.button
                    key={service.id}
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onSelectService(service.id)}
                    aria-pressed={isActive}
                    className={`absolute ${service.positionClass} flex h-[44px] items-center justify-center gap-[8px] rounded-[2px] px-[20px] transition-all omeu-focus ${
                      isActive
                        ? 'bg-[var(--omeu-primary)] text-[#fdfbf7] shadow-[0px_8px_20px_rgba(92,29,36,0.22)] ring-1 ring-[var(--omeu-primary)]'
                        : 'bg-[var(--omeu-surface)] text-[var(--omeu-pri-300)] hover:bg-[var(--omeu-blush)] hover:text-[var(--omeu-title)]'
                    }`}
                  >
                    <span className="whitespace-nowrap text-[16px] font-normal leading-normal tracking-[-0.04em]">
                      {service.label}
                    </span>
                    <img
                      src={service.icon}
                      alt=""
                      className={`size-[24px] shrink-0 transition-[filter] ${
                        isActive ? 'brightness-0 invert' : 'omeu-icon-tint'
                      }`}
                    />
                  </motion.button>
                )
              })}
            </div>
          </BlurReveal>
        </div>

        {/* Hero Headline & Primary CTAs (501:1354) */}
        <div className="mt-10 sm:mt-[56px] lg:mt-[102px] flex flex-col justify-between gap-8 sm:gap-10 lg:flex-row lg:items-end">
          <div className="max-w-[909px] space-y-[20px] sm:space-y-[24px] lg:space-y-[32px]">
            <BlurReveal immediate delay={0.22} yOffset={20} blurAmount={14}>
              <h1 className="font-playfair-display text-[36px] sm:text-[56px] lg:text-[clamp(48px,5.15vw,76px)] font-normal leading-[1] sm:leading-[0.954] tracking-[-0.06em] text-[var(--omeu-deep)]">
                We Investigate the decisions that shape products.
              </h1>
            </BlurReveal>
            <BlurReveal immediate delay={0.34} yOffset={16} blurAmount={12}>
              <p className="max-w-[552px] text-[16px] sm:text-[20px] font-light leading-[1.18] sm:leading-[1.05] tracking-[-0.05em] sm:tracking-[-0.06em] text-[var(--omeu-sec-900)]">
                We work with founders and product teams at early stage SaaS and technology companies to uncover what’s holding their products back, validate opportunities and determine what to build, improve or prioritize
              </p>
            </BlurReveal>
          </div>

          <BlurReveal
            immediate
            delay={0.42}
            yOffset={14}
            blurAmount={10}
            className="flex flex-wrap items-center gap-3 sm:gap-[24px] shrink-0"
          >
            <button
              type="button"
              onClick={onExploreWork}
              className="flex h-[42px] sm:h-[44px] w-auto sm:w-[179px] items-center justify-center gap-[6px] sm:gap-[8px] rounded-[2px] bg-[var(--omeu-blush)] px-4 sm:px-[20px] text-[14px] sm:text-[16px] font-normal tracking-[-0.06em] text-[var(--omeu-pri-300)] transition-colors hover:bg-[var(--omeu-blush-hover)] hover:text-[var(--omeu-title)] omeu-focus"
            >
              <span className="whitespace-nowrap">Explore Our Work</span>
              <img src={magniferMuted} alt="" className="size-[20px] sm:size-[24px] shrink-0 omeu-icon-tint" />
            </button>

            <button
              type="button"
              onClick={() => onBookCall('Discovery Call')}
              className="flex h-[42px] sm:h-[44px] min-w-0 sm:min-w-[219px] shrink-0 items-center justify-center gap-[6px] sm:gap-[8px] rounded-[2px] bg-[var(--omeu-primary)] px-4 sm:px-[22px] py-[10px] sm:py-[12px] text-[14px] sm:text-[16px] font-normal tracking-[-0.06em] text-[var(--omeu-on-primary)] transition-colors hover:bg-[var(--omeu-primary-hover)] omeu-focus"
            >
              <span className="whitespace-nowrap">Book a Discovery Call</span>
              <GoogleMeetIcon dotVariant="dark" />
            </button>
          </BlurReveal>
        </div>
      </div>
    </section>
  )
}

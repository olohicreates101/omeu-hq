import { useEffect, useId, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ShaderFill } from '@figma/expressive-components'
import dotSeparator from '../../assets/dot-separator.svg'
import smartphone2 from '../../assets/services/smartphone-2.svg'
import checkRead from '../../assets/services/check-read.svg'
import starIcon from '../../assets/services/star.svg'
import ServiceNoiseOverlay from '../ServiceNoiseOverlay'
import { SERVICES_WATER_SHADER } from '../../lib/custom-effects/waterCausticShader'

/**
 * Renders a white dashed connector ray with Figma's PROGRESSIVE LAYER_BLUR
 * (soft blurred fade at origin `(x1, y1)`, razor-sharp `[4, 4]` dashes at `(x2, y2)`).
 * Rotated into local ray space `(0, 0) -> (length, 0)` and revealed smoothly via
 * clipPath width so horizontal, vertical, and diagonal dashed lines always render
 * and attach cleanly to their target card.
 */
function ProgressiveDashedRay({
  x1,
  y1,
  x2,
  y2,
  visible,
  progress,
  duration = 0.38,
  blurFilterId,
}) {
  const uid = useId().replace(/:/g, '')
  const dx = x2 - x1
  const dy = y2 - y1
  const length = Math.hypot(dx, dy)
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI
  const clipId = `ray-clip-${uid}`
  const sharpGradId = `ray-sharp-${uid}`
  const blurGradId = `ray-blur-${uid}`
  const ratio = typeof progress === 'number' ? Math.max(0, Math.min(1, progress)) : visible ? 1 : 0
  const clipWidth = ratio > 0 ? length * ratio + (ratio >= 1 ? 6 : 0) : 0

  return (
    <g transform={`translate(${x1}, ${y1}) rotate(${angle})`}>
      <defs>
        <clipPath id={clipId}>
          <motion.rect
            x={-2}
            y={-14}
            height={28}
            initial={false}
            animate={{ width: clipWidth }}
            transition={{
              duration: ratio > 0 ? duration : 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        </clipPath>

        {/* Gradient on crisp dashes: misty near origin -> 100% opaque toward card */}
        <linearGradient
          id={sharpGradId}
          gradientUnits="userSpaceOnUse"
          x1={0}
          y1={0}
          x2={length}
          y2={0}
        >
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="28%" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="70%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
        </linearGradient>

        {/* Gradient on blurred halo dashes near origin */}
        <linearGradient
          id={blurGradId}
          gradientUnits="userSpaceOnUse"
          x1={0}
          y1={0}
          x2={length * 0.7}
          y2={0}
        >
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.32" />
          <stop offset="40%" stopColor="#ffffff" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g clipPath={`url(#${clipId})`} opacity={ratio > 0 ? 1 : 0}>
        {/* Progressive-blurred origin section */}
        <g filter={`url(#${blurFilterId})`}>
          <line
            x1={0}
            y1={0}
            x2={length * 0.7}
            y2={0.01}
            stroke={`url(#${blurGradId})`}
            strokeWidth="1.4"
            strokeDasharray="4 4"
          />
        </g>

        {/* Crisp destination dashes */}
        <line
          x1={0}
          y1={0}
          x2={length}
          y2={0.01}
          stroke={`url(#${sharpGradId})`}
          strokeWidth="1.15"
          strokeDasharray="4 4"
        />
      </g>
    </g>
  )
}

function AuditSpinner() {
  return (
    <motion.span
      aria-hidden="true"
      animate={{ rotate: 360 }}
      transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
      className="inline-block size-[11px] shrink-0 rounded-full border-[1.5px] border-[#d6d4d1] border-t-[#5c1d24]"
    />
  )
}

function AuditRowStatus({ status, fallbackIcon }) {
  if (status === 'loading') {
    return <AuditSpinner />
  }
  if (status === 'checked') {
    return (
      <motion.img
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 450, damping: 24 }}
        alt=""
        src={checkRead}
        className="size-[12px] shrink-0"
      />
    )
  }
  return <img alt="" src={fallbackIcon} className="size-[12px] shrink-0 opacity-45" />
}

/**
 * Choreographed Product Audits animation (Figma 646:4275):
 * 0: Phone ready ->
 * 1: Ray 1 emerges partway from phone ->
 * 2: Audit Check List card reveals ->
 * 3: Ray 1 attaches directly to Row 1 (Usability review) ->
 * 4: Row 1 spins (loading) ->
 * 5: Row 1 ticks & Ray 2 shoots out to Row 2 (Navigation assessment) ->
 * 6: Row 2 spins (loading) ->
 * 7: Row 2 ticks & Ray 3 shoots out to Row 3 (Accessibility check) ->
 * 8: Row 3 spins (loading).
 */
function ProductAuditsVisual() {
  const prefersReducedMotion = useReducedMotion()
  const blurFilterId = useId().replace(/:/g, '')
  const [stage, setStage] = useState(prefersReducedMotion ? 8 : 0)

  useEffect(() => {
    if (prefersReducedMotion) return undefined

    let timers = []
    const runSequence = () => {
      setStage(0)
      timers = [
        window.setTimeout(() => setStage(1), 260),
        window.setTimeout(() => setStage(2), 640),
        window.setTimeout(() => setStage(3), 980),
        window.setTimeout(() => setStage(4), 1240),
        window.setTimeout(() => setStage(5), 1960),
        window.setTimeout(() => setStage(6), 2260),
        window.setTimeout(() => setStage(7), 2980),
        window.setTimeout(() => setStage(8), 3280),
      ]
    }

    runSequence()
    const loop = window.setInterval(runSequence, 6400)

    return () => {
      timers.forEach((t) => window.clearTimeout(t))
      window.clearInterval(loop)
    }
  }, [prefersReducedMotion])

  const line1Progress = stage >= 3 ? 1 : stage >= 1 ? 0.58 : 0
  const row1Status = stage >= 5 ? 'checked' : stage === 4 ? 'loading' : 'idle'
  const row2Status = stage >= 7 ? 'checked' : stage === 6 ? 'loading' : 'idle'
  const row3Status = stage >= 8 ? 'loading' : 'idle'

  return (
    <div className="relative h-full w-full">
      <div className="absolute left-1/2 top-1/2 h-[354px] w-[482px] -translate-x-1/2 -translate-y-1/2 scale-[0.60] min-[390px]:scale-[0.68] min-[460px]:scale-[0.82] sm:scale-[0.94] md:scale-100 origin-center">
      {/* Smartphone 2 (Figma x=36, y=122, 151x171) */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: stage >= 1 && stage <= 7 ? 1.02 : 1 }
        }
        transition={{ duration: 0.35 }}
        className="absolute left-[36px] top-[122px] z-10 h-[171px] w-[151px]"
      >
        <img alt="" src={smartphone2} className="block size-full object-contain" />
      </motion.div>

      {/* Progressive-blur dashed rays extending sequentially and attaching to the card */}
      <svg
        aria-hidden="true"
        viewBox="0 0 482 354"
        className="pointer-events-none absolute inset-0 z-20 size-full overflow-visible"
      >
        <defs>
          <filter
            id={`audit-blur-${blurFilterId}`}
            x="-40"
            y="-40"
            width="562"
            height="434"
            filterUnits="userSpaceOnUse"
          >
            <feGaussianBlur stdDeviation="2.2" />
          </filter>
        </defs>

        <ProgressiveDashedRay
          x1={157}
          y1={164}
          x2={232}
          y2={136}
          progress={line1Progress}
          duration={0.3}
          blurFilterId={`audit-blur-${blurFilterId}`}
        />
        <ProgressiveDashedRay
          x1={158}
          y1={166}
          x2={232}
          y2={160}
          visible={stage >= 5}
          duration={0.3}
          blurFilterId={`audit-blur-${blurFilterId}`}
        />
        <ProgressiveDashedRay
          x1={158}
          y1={168}
          x2={232}
          y2={184}
          visible={stage >= 7}
          duration={0.3}
          blurFilterId={`audit-blur-${blurFilterId}`}
        />
      </svg>

      {/* Glass Audit Check List Card (Figma 646:4273, x=222.25, y=74, 223x149) */}
      <motion.div
        initial={false}
        animate={{
          opacity: stage >= 2 ? 1 : 0,
          x: stage >= 2 ? 0 : -10,
          scale: stage >= 2 ? 1 : 0.95,
          filter: stage >= 2 ? 'blur(0px)' : 'blur(4px)',
        }}
        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-[222px] top-[74px] z-10 flex h-[149px] w-[223px] flex-col items-center justify-center overflow-hidden rounded-[10px] border-[0.5px] border-white/[0.17] bg-white/[0.19] p-[3px] backdrop-blur-[4px]"
      >
        <div className="relative h-[132px] w-[203px] overflow-hidden rounded-[8px] bg-white px-[16px] pt-[12.5px]">
          <p className="text-[14px] font-light leading-normal tracking-[-0.06em] text-[#6a6968]">
            Audit Check List
          </p>
          <div className="mt-[14px] flex flex-col gap-[8px]">
            <div className="flex items-center gap-[8px]">
              <AuditRowStatus status={row1Status} fallbackIcon={checkRead} />
              <span
                className={`text-[12px] font-light leading-normal tracking-[-0.06em] transition-colors duration-200 ${
                  stage >= 4 ? 'text-[#6a6968]' : 'text-[#b4b2af]'
                }`}
              >
                Usability review
              </span>
            </div>

            <div className="flex items-center gap-[8px]">
              <AuditRowStatus status={row2Status} fallbackIcon={checkRead} />
              <span
                className={`text-[12px] font-light leading-normal tracking-[-0.06em] transition-colors duration-200 ${
                  stage >= 6 ? 'text-[#6a6968]' : 'text-[#b4b2af]'
                }`}
              >
                Navigation assessment
              </span>
            </div>

            <div className="flex items-center gap-[8px]">
              <AuditRowStatus status={row3Status} fallbackIcon={starIcon} />
              <span
                className={`text-[12px] font-light leading-normal tracking-[-0.06em] transition-colors duration-200 ${
                  stage >= 8 ? 'text-[#6a6968]' : 'text-[#b4b2af]'
                }`}
              >
                Accessibility check
              </span>
            </div>
          </div>
        </div>
      </motion.div>
      </div>
    </div>
  )
}

const DISCOVERY_NODES = [
  {
    id: 'user-research',
    label: 'User Research',
    boxClass: 'left-[78px] top-[51px] w-[95px]',
    ray: { x1: 212, y1: 152, x2: 126, y2: 82 },
  },
  {
    id: 'market-research',
    label: 'Market Research',
    boxClass: 'left-[294px] top-[51px] w-[105px]',
    ray: { x1: 267, y1: 152, x2: 346, y2: 82 },
  },
  {
    id: 'product-strategy',
    label: 'Product Strategy',
    boxClass: 'left-[326px] top-[162px] w-[105px]',
    ray: { x1: 277, y1: 177, x2: 327, y2: 177 },
  },
  {
    id: 'opportunity-maps',
    label: 'Opportunity Maps',
    boxClass: 'left-[308px] top-[277px] w-[112px]',
    ray: { x1: 267, y1: 201, x2: 358, y2: 278 },
  },
  {
    id: 'problem-identification',
    label: 'Problem Identification',
    boxClass: 'left-[64px] top-[277px] w-[129px]',
    ray: { x1: 213, y1: 201, x2: 129, y2: 278 },
  },
  {
    id: 'competitors',
    label: 'Competitors',
    boxClass: 'left-[69px] top-[162px] w-[85px]',
    ray: { x1: 203, y1: 177, x2: 153, y2: 177 },
  },
]

function DiscoveryNodePill({ label, className, visible }) {
  return (
    <motion.div
      initial={false}
      animate={{
        opacity: visible ? 1 : 0,
        scale: visible ? 1 : 0.86,
        filter: visible ? 'blur(0px)' : 'blur(3px)',
      }}
      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
      className={`absolute z-10 flex h-[30px] flex-col items-center justify-center overflow-hidden rounded-[10px] border-[0.5px] border-white/[0.17] bg-white/[0.19] p-[3px] backdrop-blur-[4px] ${className}`}
    >
      <div className="flex h-[23px] w-full items-center justify-center rounded-[8px] bg-white px-[7px]">
        <span className="whitespace-nowrap text-[12px] font-normal leading-none tracking-[-0.06em] text-[#4d4f53]">
          {label}
        </span>
      </div>
    </motion.div>
  )
}

/**
 * Choreographed Product Discovery animation (Figma 646:4276):
 * - A white highlight arc continuously rolls strictly along the circular search glass rim
 * - Radial dashed lines with progressive blur shoot out clockwise one by one
 *   and attach directly to each of the 6 discovery cards sequentially.
 */
function ProductDiscoveryVisual() {
  const prefersReducedMotion = useReducedMotion()
  const filterUid = useId().replace(/:/g, '')
  const [lineStep, setLineStep] = useState(prefersReducedMotion ? 6 : 0)
  const [cardStep, setCardStep] = useState(prefersReducedMotion ? 6 : 0)

  useEffect(() => {
    if (prefersReducedMotion) return undefined

    let timers = []
    const runSequence = () => {
      setLineStep(0)
      setCardStep(0)
      timers = []
      DISCOVERY_NODES.forEach((_, index) => {
        const lineTime = 350 + index * 560
        const cardTime = lineTime + 250
        timers.push(window.setTimeout(() => setLineStep(index + 1), lineTime))
        timers.push(window.setTimeout(() => setCardStep(index + 1), cardTime))
      })
    }

    runSequence()
    const loop = window.setInterval(runSequence, 7600)

    return () => {
      timers.forEach((t) => window.clearTimeout(t))
      window.clearInterval(loop)
    }
  }, [prefersReducedMotion])

  return (
    <div className="relative h-full w-full">
      <div className="absolute left-1/2 top-1/2 h-[353px] w-[480px] -translate-x-1/2 -translate-y-1/2 scale-[0.60] min-[390px]:scale-[0.68] min-[460px]:scale-[0.82] sm:scale-[0.94] md:scale-100 origin-center">
      {/* Radial progressive-blur dashed lines matching Figma 657:4317..4322 */}
      <svg
        aria-hidden="true"
        viewBox="0 0 480 353"
        className="pointer-events-none absolute inset-0 z-0 size-full overflow-visible"
      >
        <defs>
          <filter
            id={`disc-blur-${filterUid}`}
            x="-40"
            y="-40"
            width="560"
            height="433"
            filterUnits="userSpaceOnUse"
          >
            <feGaussianBlur stdDeviation="2.2" />
          </filter>
        </defs>

        {DISCOVERY_NODES.map((node, idx) => (
          <ProgressiveDashedRay
            key={node.id}
            x1={node.ray.x1}
            y1={node.ray.y1}
            x2={node.ray.x2}
            y2={node.ray.y2}
            visible={lineStep >= idx + 1}
            duration={0.32}
            blurFilterId={`disc-blur-${filterUid}`}
          />
        ))}
      </svg>

      {/* 6 Frosted Node Pills matching Figma 657:4333..4359 */}
      {DISCOVERY_NODES.map((node, idx) => (
        <DiscoveryNodePill
          key={node.id}
          label={node.label}
          visible={cardStep >= idx + 1}
          className={node.boxClass}
        />
      ))}

      {/* Center Magnifer Rounded (657:4384) with static base & HTML-centered rolling shine */}
      <div className="absolute left-1/2 top-[128px] z-10 size-[97px] -translate-x-1/2">
        <svg viewBox="0 0 97 97" fill="none" className="block size-full overflow-visible">
          {/* Bottom-left teardrop handle aligned cleanly outside r=36.375 circle at (48.5, 48.5) */}
          <g transform="rotate(90 48.5 48.5) translate(4.04 4.04)">
            <path
              d="M86.5296 86.5296C87.4455 85.6137 87.9035 85.1557 88.1569 84.7731C89.6412 82.5316 88.8762 79.4993 86.5062 78.2302C86.1016 78.0136 85.4812 77.8277 84.2404 77.4559C82.8847 77.0496 82.2068 76.8465 81.7297 76.8072C78.9209 76.576 76.576 78.9209 76.8072 81.7297C76.8465 82.2068 77.0496 82.8847 77.4559 84.2404C77.8277 85.4812 78.0136 86.1016 78.2302 86.5062C79.4993 88.8762 82.5316 89.6412 84.7731 88.1569C85.1557 87.9035 85.6137 87.4455 86.5296 86.5296Z"
              stroke="#B8A3A6"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </g>

          {/* Subtle Liquid Glass lens ring */}
          <circle
            cx="48.5"
            cy="48.5"
            r="36.375"
            fill="rgba(255,255,255,0.03)"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.5"
          />
        </svg>

        {/* Rotating wrapper centered strictly at CSS 50% 50% = (48.5, 48.5) so shine stays locked onto circle rim */}
        <motion.div
          className="pointer-events-none absolute inset-0"
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 3.2, repeat: Infinity, ease: 'linear' }
          }
        >
          <svg viewBox="0 0 97 97" fill="none" className="block size-full overflow-visible">
            <defs>
              <linearGradient id={`ring-roll-${filterUid}`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                <stop offset="45%" stopColor="#ffffff" stopOpacity="0.98" />
                <stop offset="85%" stopColor="#ffffff" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <circle
              cx="48.5"
              cy="48.5"
              r="36.375"
              stroke={`url(#ring-roll-${filterUid})`}
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeDasharray="68 162"
            />
          </svg>
        </motion.div>
      </div>
      </div>
    </div>
  )
}

/**
 * Reworked Figma Services card (512x542, nodes 646:4275 & 646:4276) with Water Caustic shader + noise + animations.
 */
export default function ServiceShaderCard({
  item,
  visualType,
  currency = 'usd',
  onBookCall,
}) {
  const displayPrice = currency === 'ngn' && item.ngnPrice ? item.ngnPrice : item.price
  return (
    <article
      onClick={() => onBookCall(item.bookingLabel)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onBookCall(item.bookingLabel)
        }
      }}
      className="group flex w-full max-w-[512px] sm:min-h-[542px] cursor-pointer flex-col justify-between bg-[var(--omeu-surface)] transition-shadow hover:shadow-[0px_14px_34px_rgba(65,21,26,0.12)] omeu-focus"
    >
      {/* Top visual pane (250px mobile, 353px sm+) */}
      <div
        className="relative h-[250px] sm:h-[353px] w-full overflow-hidden border-b border-[#f4f4f4] dark:border-[var(--omeu-border)]"
        style={{
          background:
            'radial-gradient(circle at 50% 47%, rgba(107, 26, 42, 0.92) 0%, rgba(145, 108, 113, 0.94) 68%, rgba(167, 142, 145, 0.96) 100%)',
        }}
      >
        <ShaderFill
          shader={SERVICES_WATER_SHADER}
          className="pointer-events-none absolute inset-0 size-full"
        />

        <ServiceNoiseOverlay />

        {visualType === 'audits' ? <ProductAuditsVisual /> : <ProductDiscoveryVisual />}
      </div>

      {/* Bottom copy block matching Figma 620:2329 / 646:4298 */}
      <div className="flex flex-1 flex-col justify-start gap-4 sm:gap-[24px] px-5 pt-5 pb-6 sm:px-[29px] sm:pt-[25px] sm:pb-[20px]">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[20px] sm:text-[24px] font-light leading-[1.268] tracking-[-0.06em] text-[var(--omeu-title)]">
          <h2>
            {item.title}
          </h2>

          <div className="flex items-center gap-[4px] whitespace-nowrap">
            <span>{displayPrice}</span>
            <img src={dotSeparator} alt="" className="size-[5px] shrink-0 omeu-icon-tint" />
            <span>{item.timeline}</span>
          </div>
        </div>

        <p className="text-[16px] sm:text-[20px] font-light leading-[1.32] sm:leading-[1.268] tracking-[-0.05em] sm:tracking-[-0.06em] text-[var(--omeu-sec-800)]">
          {item.description}
        </p>
      </div>
    </article>
  )
}

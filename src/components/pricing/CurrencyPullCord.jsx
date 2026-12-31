import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react'

/**
 * Tactile hanging pull-cord on pricing cards:
 * Drag downward (or click/tap) to switch all pricing cards between USD ($) and Naira (₦).
 */
export default function CurrencyPullCord({
  currency = 'usd',
  onToggle,
  variant = 'light',
  className = '',
}) {
  const prefersReducedMotion = useReducedMotion()
  const pullY = useMotionValue(0)
  const cordHeight = useTransform(pullY, (y) => 18 + Math.max(0, y))
  const didDragRef = useRef(false)
  const isFeatured = variant === 'featured'
  const isNgn = currency === 'ngn'

  const nextLabel = isNgn ? '$ USD' : '₦ NGN'

  return (
    <div
      className={`pointer-events-auto flex flex-col items-center select-none ${className}`}
    >
      {/* Dynamic vertical cord attached to top edge of card */}
      <motion.div
        aria-hidden="true"
        style={{ height: prefersReducedMotion ? 18 : cordHeight }}
        className={`w-[1px] transition-colors ${
          isFeatured ? 'bg-[#fdfbf7]/55' : 'bg-[var(--omeu-pri-200)]'
        }`}
      />

      {/* Draggable + clickable weight tag */}
      <motion.button
        type="button"
        drag={prefersReducedMotion ? false : 'y'}
        dragConstraints={{ top: 0, bottom: 26 }}
        dragElastic={0.14}
        dragSnapToOrigin
        style={{ y: prefersReducedMotion ? 0 : pullY }}
        onDragStart={() => {
          didDragRef.current = false
        }}
        onDrag={(_, info) => {
          if (info.offset.y > 5) {
            didDragRef.current = true
          }
        }}
        onDragEnd={(_, info) => {
          if (info.offset.y >= 10) {
            onToggle?.()
          }
          window.setTimeout(() => {
            didDragRef.current = false
          }, 50)
        }}
        onClick={(e) => {
          e.stopPropagation()
          if (didDragRef.current) return
          onToggle?.()
        }}
        whileHover={prefersReducedMotion ? undefined : { y: 3 }}
        whileTap={prefersReducedMotion ? undefined : { y: 8 }}
        aria-label={`Pull or tap to switch to ${isNgn ? 'USD' : 'Naira'} pricing`}
        title={`Pull or tap to view ${isNgn ? 'USD ($)' : 'Naira (₦)'} prices`}
        className={`inline-flex items-center gap-1 rounded-[2px] border px-2 py-0.5 text-[11px] font-medium tracking-[-0.01em] shadow-xs transition-colors cursor-grab active:cursor-grabbing omeu-focus ${
          isFeatured
            ? isNgn
              ? 'border-[#fdfbf7] bg-[#fdfbf7] text-[#5c1d24]'
              : 'border-[#fdfbf7]/40 bg-[#41151a]/75 text-[#fdfbf7] hover:bg-[#fdfbf7] hover:text-[#5c1d24]'
            : isNgn
              ? 'border-[var(--omeu-primary)] bg-[var(--omeu-primary)] text-[var(--omeu-on-primary)]'
              : 'border-[var(--omeu-border)] bg-[var(--omeu-canvas)] text-[var(--omeu-title)] hover:border-[var(--omeu-primary)]'
        }`}
      >
        <span>{nextLabel}</span>
        <span aria-hidden="true" className="text-[10px] opacity-75">
          ↓
        </span>
      </motion.button>
    </div>
  )
}

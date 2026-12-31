import { useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'

/**
 * Shared pointer-tracking cursor light + perimeter stroke ring overlay for Pricing cards.
 * Updates CSS custom properties directly on the card node for 60fps zero-rerender tracking.
 */
export function usePricingCursorGlow() {
  const cardRef = useRef(null)
  const [hovered, setHovered] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  const handlePointerMove = (e) => {
    const el = cardRef.current
    if (!el || prefersReducedMotion) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--cx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--cy', `${e.clientY - rect.top}px`)
  }

  return {
    cardRef,
    hovered: hovered && !prefersReducedMotion,
    pointerHandlers: prefersReducedMotion
      ? {}
      : {
          onPointerMove: handlePointerMove,
          onPointerEnter: (e) => {
            handlePointerMove(e)
            setHovered(true)
          },
          onPointerLeave: () => setHovered(false),
        },
  }
}

export function PricingCursorGlowOverlay({ hovered, featured = false }) {
  return (
    <>
      {/* Cursor-following soft surface glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-[5] transition-opacity duration-300 ${
          hovered ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background: featured
            ? 'radial-gradient(340px circle at var(--cx, 50%) var(--cy, 50%), rgba(253, 251, 247, 0.14) 0%, rgba(227, 125, 137, 0.06) 45%, transparent 75%)'
            : 'radial-gradient(340px circle at var(--cx, 50%) var(--cy, 50%), rgba(180, 68, 82, 0.11) 0%, rgba(227, 125, 137, 0.05) 45%, transparent 75%)',
        }}
      />

      {/* Crisp cursor-following border stroke ring */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-[15] transition-opacity duration-300 ${
          hovered ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          padding: '1.5px',
          background: featured
            ? 'radial-gradient(280px circle at var(--cx, 50%) var(--cy, 50%), rgba(253, 251, 247, 0.96) 0%, rgba(227, 125, 137, 0.72) 40%, transparent 72%)'
            : 'radial-gradient(280px circle at var(--cx, 50%) var(--cy, 50%), rgba(132, 41, 52, 0.95) 0%, rgba(227, 125, 137, 0.7) 42%, transparent 74%)',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />
    </>
  )
}

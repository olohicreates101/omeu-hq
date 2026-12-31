import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

/**
 * Scroll-linked progressive blur reveal:
 * As you move/scroll through the page, content smoothly sharpens from blurred to crisp focus.
 */
function ScrollProgressiveReveal({ children, className = '', yOffset = 24, blurAmount = 16 }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 98%', 'start 62%'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.45, 1], [0.18, 0.72, 1])
  const y = useTransform(scrollYProgress, [0, 1], [yOffset, 0])
  const filter = useTransform(
    scrollYProgress,
    [0, 0.55, 1],
    [`blur(${blurAmount}px)`, `blur(${Math.round(blurAmount * 0.35)}px)`, 'blur(0px)']
  )

  return (
    <motion.div ref={ref} style={{ opacity, y, filter }} className={className}>
      {children}
    </motion.div>
  )
}

export default function BlurReveal({
  children,
  className = '',
  delay = 0,
  duration = 0.72,
  yOffset = 22,
  blurAmount = 16,
  immediate = false,
}) {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  if (immediate) {
    return (
      <motion.div
        className={className}
        initial={{
          opacity: 0,
          y: yOffset,
          filter: `blur(${blurAmount}px)`,
        }}
        animate={{
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
        }}
        transition={{
          duration,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <ScrollProgressiveReveal className={className} yOffset={yOffset} blurAmount={blurAmount}>
      {children}
    </ScrollProgressiveReveal>
  )
}

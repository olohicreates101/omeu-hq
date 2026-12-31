import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

/**
 * Interactive dissipating dot-grid canvas for Hero and Footer sections.
 * - hero: ambient fading grid that scatters on pointer sweep.
 * - footer: ambient fading dot field where particle dots form "Omeu HQ",
 *   smoothly disperse across the canvas, and gather back into "Omeu HQ".
 */
export default function DissipatingDots({ isDark = false, variant = 'hero' }) {
  const canvasRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const spacing = 24
    const pointerRadius = 155
    let width = 0
    let height = 0
    let dpr = 1
    let dots = []
    let wordDots = []
    let rafId = null
    let pointer = { x: -9999, y: -9999, active: false }
    const startTime = performance.now()

    const buildWordDots = (w, h) => {
      const offscreen = document.createElement('canvas')
      const isMobile = w < 640
      const bandHeight = isMobile ? 76 : 138
      const topPad = isMobile ? 20 : 34
      offscreen.width = Math.max(1, Math.floor(w))
      offscreen.height = bandHeight
      const octx = offscreen.getContext('2d')
      if (!octx) return []

      const fontSize = isMobile
        ? Math.max(32, Math.min(50, w * 0.115))
        : Math.max(54, Math.min(104, w * 0.082))
      octx.clearRect(0, 0, offscreen.width, offscreen.height)
      octx.fillStyle = '#000'
      octx.textAlign = 'center'
      octx.textBaseline = 'middle'
      octx.font = `600 ${fontSize}px "Playfair Display", Georgia, serif`
      octx.fillText('Omeu HQ', offscreen.width / 2, bandHeight * 0.52)

      const img = octx.getImageData(0, 0, offscreen.width, offscreen.height).data
      const step = isMobile ? 2 : 3
      const rawPoints = []

      for (let y = 0; y < offscreen.height; y += step) {
        for (let x = 0; x < offscreen.width; x += step) {
          const alpha = img[(y * offscreen.width + x) * 4 + 3]
          if (alpha > 120) {
            rawPoints.push({ x, y })
          }
        }
      }

      // Sample evenly with a tight stride so letterforms stay crisp even on mobile
      const maxPoints = isMobile ? 720 : 1200
      const stride = rawPoints.length > maxPoints ? rawPoints.length / maxPoints : 1
      const sampled = []

      for (let idx = 0; idx < rawPoints.length; idx += stride) {
        const pt = rawPoints[Math.floor(idx)]
        const hashA = Math.sin(pt.x * 12.9898 + pt.y * 78.233) * 43758.5453
        const rand1 = hashA - Math.floor(hashA)
        const hashB = Math.sin(pt.x * 39.346 + pt.y * 11.135) * 24634.6345
        const rand2 = hashB - Math.floor(hashB)

        const driftRadius = 90 + rand1 * Math.max(120, w * 0.28)
        const driftAngle = rand2 * Math.PI * 2

        sampled.push({
          tx: pt.x,
          ty: pt.y + topPad,
          dx: Math.max(20, Math.min(w - 20, pt.x + Math.cos(driftAngle) * driftRadius)),
          dy: Math.max(20, Math.min(h - 36, pt.y + Math.abs(Math.sin(driftAngle)) * (h * 0.65))),
          x: pt.x,
          y: pt.y + topPad,
          stagger: rand1 * 0.22,
          phase: rand2 * Math.PI * 2,
          size: (isMobile ? 0.92 : 1.1) + rand1 * 0.25,
        })
      }

      return sampled
    }

    const buildDots = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      dots = []
      const cols = Math.ceil(width / spacing) + 1
      const rows = Math.ceil(height / spacing) + 1
      const offsetX = ((width % spacing) || spacing) / 2
      const offsetY = ((height % spacing) || spacing) / 2

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const bx = offsetX + c * spacing
          const by = offsetY + r * spacing
          dots.push({
            bx,
            by,
            x: bx,
            y: by,
            alpha: 1,
            scale: 1,
            phase: (c * 0.37 + r * 0.53) % (Math.PI * 2),
          })
        }
      }

      wordDots = variant === 'footer' ? buildWordDots(width, height) : []
    }

    const computeEdgeFade = (bx, by) => {
      const normX = (bx - width / 2) / Math.max(1, width / 2)
      const sideFade = Math.max(0, 1 - Math.pow(Math.abs(normX), 2.8))

      if (variant === 'hero') {
        const bottomFade = Math.max(0, Math.min(1, (height - by) / (height * 0.24)))
        const topFade = Math.max(0, Math.min(1, by / 48))
        return sideFade * bottomFade * topFade
      }
      const topFade = Math.max(0, Math.min(1, by / (height * 0.28)))
      const bottomFade = Math.max(0, Math.min(1, (height - by) / 36))
      return sideFade * topFade * bottomFade
    }

    // 9.5s cycle: Hold formed "Omeu HQ" -> Disperse -> Drift -> Gather back
    const getCycleGather = (elapsedSec) => {
      const cycle = 9.5
      const t = elapsedSec % cycle
      if (t < 2.8) return 1
      if (t < 5.1) return 1 - easeInOutCubic((t - 2.8) / 2.3)
      if (t < 6.6) return 0
      return easeInOutCubic((t - 6.6) / 2.9)
    }

    const drawFrame = (now) => {
      ctx.clearRect(0, 0, width, height)
      const elapsedSec = (now - startTime) * 0.001
      const t = elapsedSec * 1.4
      const rgb = isDark ? '236, 200, 205' : '92, 29, 36'
      const baseMaxAlpha = isDark ? 0.2 : 0.14

      // 1. Ambient interactive dot grid
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i]
        const edgeFade = computeEdgeFade(d.bx, d.by)
        if (edgeFade <= 0.01) continue

        let targetX = d.bx
        let targetY = d.by
        let targetAlpha = 1
        let targetScale = 1

        if (!prefersReducedMotion) {
          const wave = 0.55 + 0.45 * Math.sin(t + d.phase)
          targetAlpha *= 0.52 + 0.48 * wave

          if (pointer.active) {
            const dx = d.bx - pointer.x
            const dy = d.by - pointer.y
            const dist = Math.hypot(dx, dy)
            if (dist < pointerRadius && dist > 0.001) {
              const strength = Math.pow(1 - dist / pointerRadius, 1.5)
              const push = 26 * strength
              targetX = d.bx + (dx / dist) * push
              targetY = d.by + (dy / dist) * push
              targetAlpha *= Math.max(0.05, 1 - strength * 0.92)
              targetScale = Math.max(0.25, 1 - strength * 0.72)
            }
          }

          d.x += (targetX - d.x) * 0.14
          d.y += (targetY - d.y) * 0.14
          d.alpha += (targetAlpha - d.alpha) * 0.14
          d.scale += (targetScale - d.scale) * 0.14
        } else {
          d.x = targetX
          d.y = targetY
          d.alpha = 0.85
          d.scale = 1
        }

        const finalAlpha = baseMaxAlpha * edgeFade * d.alpha
        if (finalAlpha <= 0.008) continue

        const radius = 1.15 * d.scale
        ctx.fillStyle = `rgba(${rgb}, ${finalAlpha.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(d.x, d.y, radius, 0, Math.PI * 2)
        ctx.fill()
      }

      // 2. Footer "Omeu HQ" morphing particle formation (form -> disperse -> reform)
      if (variant === 'footer' && wordDots.length > 0) {
        const baseGather = prefersReducedMotion ? 1 : getCycleGather(elapsedSec)
        const formColor = isDark ? '240, 215, 218' : '92, 29, 36'

        for (let i = 0; i < wordDots.length; i++) {
          const wDot = wordDots[i]
          const localGather = prefersReducedMotion
            ? 1
            : Math.max(0, Math.min(1, baseGather * (1 + wDot.stagger) - wDot.stagger * 0.5))

          const swayX = prefersReducedMotion ? 0 : Math.sin(elapsedSec * 1.1 + wDot.phase) * (1 - localGather) * 14
          const swayY = prefersReducedMotion ? 0 : Math.cos(elapsedSec * 0.9 + wDot.phase) * (1 - localGather) * 12

          let targetX = wDot.dx + swayX + (wDot.tx - (wDot.dx + swayX)) * localGather
          let targetY = wDot.dy + swayY + (wDot.ty - (wDot.dy + swayY)) * localGather

          let pointerFade = 1
          if (!prefersReducedMotion && pointer.active) {
            const dx = targetX - pointer.x
            const dy = targetY - pointer.y
            const dist = Math.hypot(dx, dy)
            if (dist < pointerRadius && dist > 0.001) {
              const strength = Math.pow(1 - dist / pointerRadius, 1.4)
              targetX += (dx / dist) * 34 * strength
              targetY += (dy / dist) * 34 * strength
              pointerFade = Math.max(0.2, 1 - strength * 0.72)
            }
          }

          if (!prefersReducedMotion) {
            wDot.x += (targetX - wDot.x) * 0.14
            wDot.y += (targetY - wDot.y) * 0.14
          } else {
            wDot.x = targetX
            wDot.y = targetY
          }

          const alpha = (0.14 + 0.62 * localGather) * pointerFade
          const dotRadius = wDot.size * (0.78 + 0.28 * localGather)
          ctx.fillStyle = `rgba(${formColor}, ${alpha.toFixed(3)})`
          ctx.beginPath()
          ctx.arc(wDot.x, wDot.y, dotRadius, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(drawFrame)
      }
    }

    const handlePointerMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      if (x >= -180 && x <= rect.width + 180 && y >= -180 && y <= rect.height + 180) {
        pointer = { x, y, active: true }
      } else {
        pointer.active = false
      }
    }

    const handlePointerLeave = () => {
      pointer.active = false
    }

    let cancelled = false
    buildDots()
    if (variant === 'footer' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) {
          buildDots()
          if (prefersReducedMotion) drawFrame(performance.now())
        }
      })
    }

    if (prefersReducedMotion) {
      drawFrame(performance.now())
    } else {
      rafId = requestAnimationFrame(drawFrame)
      window.addEventListener('pointermove', handlePointerMove, { passive: true })
      document.addEventListener('mouseleave', handlePointerLeave)
    }

    const ro = new ResizeObserver(() => {
      buildDots()
      if (prefersReducedMotion) drawFrame(performance.now())
    })
    ro.observe(canvas)

    return () => {
      cancelled = true
      if (rafId) cancelAnimationFrame(rafId)
      ro.disconnect()
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('mouseleave', handlePointerLeave)
    }
  }, [isDark, variant, prefersReducedMotion])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full select-none"
    />
  )
}

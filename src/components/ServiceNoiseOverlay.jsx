import { useId } from 'react'

/**
 * White monochrome fine grain SVG overlay matching Figma MONOTONE NOISE (density 0.2, noiseSize 0.5).
 */
export default function ServiceNoiseOverlay() {
  const filterId = useId()
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full opacity-[0.45] mix-blend-screen"
    >
      <filter id={filterId}>
        <feTurbulence
          type="fractalNoise"
          baseFrequency="1.05"
          numOctaves="3"
          stitchTiles="stitch"
        />
        <feColorMatrix
          type="matrix"
          values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0.52 0 0 0 -0.16"
        />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${filterId})`} />
    </svg>
  )
}

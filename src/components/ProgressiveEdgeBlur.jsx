/**
 * Progressive optical blur strips along the top (under the navbar) and bottom viewport edges
 * so content smoothly dissolves in and out of blur as the user scrolls.
 */
export default function ProgressiveEdgeBlur() {
  return (
    <>
      {/* Top progressive edge blur below the 66px sticky navbar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-[66px] z-30 h-14 backdrop-blur-[8px]"
        style={{
          WebkitMaskImage:
            'linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 45%, rgba(0,0,0,0) 100%)',
          maskImage:
            'linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 45%, rgba(0,0,0,0) 100%)',
        }}
      />

      {/* Bottom progressive edge blur */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-20 backdrop-blur-[10px]"
        style={{
          WebkitMaskImage:
            'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 45%, rgba(0,0,0,0) 100%)',
          maskImage:
            'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 45%, rgba(0,0,0,0) 100%)',
        }}
      />
    </>
  )
}

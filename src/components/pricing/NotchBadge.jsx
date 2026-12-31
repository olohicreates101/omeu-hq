/**
 * Recessed top-edge category pill matching the Figma notch badges on pricing cards.
 */
export default function NotchBadge({ label, icon, align = 'right', widthClass = '' }) {
  const positionClass =
    align === 'center' ? 'left-1/2 -translate-x-1/2' : 'right-0'

  return (
    <div
      className={`absolute top-0 z-10 ${positionClass} ${widthClass} flex h-[44px] items-center justify-center gap-[8px] rounded-[2px] bg-[var(--omeu-canvas)] px-[20px] transition-colors`}
    >
      <span className="whitespace-nowrap text-[16px] font-normal tracking-[-0.06em] text-[var(--omeu-title)]">
        {label}
      </span>
      <img src={icon} alt="" className="size-[24px] shrink-0 omeu-icon-tint" />
    </div>
  )
}

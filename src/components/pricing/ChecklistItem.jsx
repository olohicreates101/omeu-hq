import verifiedCheckDark from '../../assets/verified-check.svg'
import verifiedCheckLight from '../../assets/verified-check-light.svg'

/**
 * Single feature checklist row inside a Clear Scope pricing card.
 */
export default function ChecklistItem({ text, tone = 'muted' }) {
  const isFeatured = tone === 'light'
  const textColor = isFeatured
    ? 'text-[#fdfbf7]'
    : tone === 'ink'
      ? 'text-[var(--omeu-sec-900)]'
      : 'text-[var(--omeu-sec-800)]'

  return (
    <li className="flex items-start gap-[8px]">
      <img
        src={isFeatured ? verifiedCheckLight : verifiedCheckDark}
        alt=""
        className={`mt-0.5 size-[25px] shrink-0 ${isFeatured ? '' : 'omeu-icon-tint'}`}
      />
      <span
        className={`text-[18px] sm:text-[20px] font-light leading-[1.268] tracking-[-0.04em] ${textColor}`}
      >
        {text}
      </span>
    </li>
  )
}

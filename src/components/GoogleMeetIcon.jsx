import meetVector from '../assets/meet-vector.svg'
import meetGroupMask from '../assets/meet-group-mask.svg'
import meetGroupFill from '../assets/meet-group-fill.svg'
import meetVector2Dark from '../assets/meet-vector2-dark.svg'
import meetVector2Light from '../assets/meet-vector2-light.svg'
import meetVector3 from '../assets/meet-vector3.svg'

/**
 * Renders the Figma Google Meet camera badge using the local downloaded SVG layers.
 */
export default function GoogleMeetIcon({ dotVariant = 'dark', className = 'size-6' }) {
  const dotSrc = dotVariant === 'light' ? meetVector2Light : meetVector2Dark

  return (
    <span className={`relative inline-block shrink-0 overflow-hidden ${className}`} aria-hidden="true">
      <img
        alt=""
        src={meetVector}
        className="absolute inset-[16.67%_29.17%_16.67%_9.38%] h-[66.66%] w-[61.45%] object-contain"
      />
      <span
        className="absolute inset-[16.67%_29.17%_16.67%_9.38%] h-[66.66%] w-[61.45%] overflow-hidden"
        style={{
          WebkitMaskImage: `url(${meetGroupMask})`,
          maskImage: `url(${meetGroupMask})`,
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskSize: '100% 100%',
          maskSize: '100% 100%',
        }}
      >
        <img alt="" src={meetGroupFill} className="size-full rotate-90 scale-150 object-cover" />
      </span>
      <img
        alt=""
        src={dotSrc}
        className="absolute left-[17.71%] top-[62.09%] h-[13.33%] w-[13.33%] object-contain"
      />
      <img
        alt=""
        src={meetVector3}
        className="absolute left-[70.83%] top-[26.33%] h-[49.42%] w-[22.92%] object-contain"
      />
    </span>
  )
}

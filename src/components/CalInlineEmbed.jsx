import { useEffect, useRef } from 'react'

const CAL_EMBED_SCRIPT = 'https://app.cal.com/embed/embed.js'
const CAL_ORIGIN = 'https://app.cal.com'
let calMountCounter = 0

function ensureCalLoader() {
  if (typeof window === 'undefined') return null
  if (!window.Cal) {
    ;(function (C, A, L) {
      const p = function (a, ar) {
        a.q.push(ar)
      }
      const d = C.document
      C.Cal =
        C.Cal ||
        function () {
          const cal = C.Cal
          const ar = arguments
          if (!cal.loaded) {
            cal.ns = {}
            cal.q = cal.q || []
            const script = d.createElement('script')
            script.src = A
            script.async = true
            d.head.appendChild(script)
            cal.loaded = true
          }
          if (ar[0] === L) {
            const api = function () {
              p(api, arguments)
            }
            const namespace = ar[1]
            api.q = api.q || []
            if (typeof namespace === 'string') {
              cal.ns[namespace] = cal.ns[namespace] || api
              p(cal.ns[namespace], ar)
              p(cal, ['initNamespace', namespace])
            } else {
              p(cal, ar)
            }
            return
          }
          p(cal, ar)
        }
    })(window, CAL_EMBED_SCRIPT, 'init')
  }
  return window.Cal
}

/**
 * Renders Cal.com's official interactive inline scheduler (`embed.js`) inside a scoped namespace.
 */
export default function CalInlineEmbed({
  calLink,
  name = '',
  email = '',
  notes = '',
  compact = false,
}) {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container || !calLink) return undefined

    const namespace = `omeu-cal-${++calMountCounter}`

    const isDark = document.documentElement.classList.contains('dark')
    const theme = isDark ? 'dark' : 'light'
    const Cal = ensureCalLoader()
    if (!Cal) return undefined

    container.innerHTML = ''

    Cal('init', namespace, { origin: CAL_ORIGIN })

    const nsApi = Cal.ns?.[namespace] || Cal
    const inlineConfig = {
      layout: 'month_view',
      theme,
    }
    if (name) inlineConfig.name = name
    if (email) inlineConfig.email = email
    if (notes) inlineConfig.notes = notes

    nsApi('inline', {
      elementOrSelector: container,
      calLink,
      config: inlineConfig,
    })

    nsApi('ui', {
      theme,
      styles: {
        branding: {
          brandColor: isDark ? '#842934' : '#5c1d24',
        },
      },
      hideEventTypeDetails: false,
      layout: 'month_view',
    })

    return () => {
      container.innerHTML = ''
    }
  }, [calLink, name, email, notes])

  return (
    <div
      className={`relative w-full overflow-x-hidden overflow-y-auto rounded-[4px] border border-[var(--omeu-border)] bg-[var(--omeu-canvas)] ${
        compact ? 'min-h-[340px] sm:min-h-[420px] max-h-[54dvh]' : 'min-h-[500px]'
      }`}
    >
      <div
        ref={containerRef}
        className={`w-full ${compact ? 'min-h-[340px] sm:min-h-[420px]' : 'min-h-[500px]'}`}
      />
    </div>
  )
}

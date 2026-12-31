import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import closeIcon from '../assets/close-icon.svg'
import DiscoveryBookingForm from './DiscoveryBookingForm'

export default function BookingModal({ isOpen, initialService, initialMode = 'cal', onClose }) {
  const [mode, setMode] = useState(initialMode)

  useEffect(() => {
    if (isOpen) setMode(initialMode || 'cal')
  }, [isOpen, initialMode])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 sm:p-5 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-title"
            className={`max-h-[92dvh] w-full overflow-y-auto rounded-[2px] border border-[var(--omeu-border)] bg-[var(--omeu-canvas)] p-5 sm:p-7 shadow-[0px_24px_60px_rgba(0,0,0,0.3)] transition-[max-width] duration-200 ${
              mode === 'cal' ? 'max-w-[940px]' : 'max-w-[540px]'
            }`}
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="font-playfair-wordmark text-[18px] font-bold text-[var(--omeu-title)]">
                  O; HQ
                </p>
                <h3
                  id="booking-modal-title"
                  className="mt-1 font-playfair-display text-[28px] sm:text-[32px] leading-[1.08] tracking-[-0.03em] text-[var(--omeu-deep)]"
                >
                  {mode === 'cal' ? 'Schedule a Discovery Call' : 'Send a Project Brief'}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking dialog"
                className="flex size-[34px] items-center justify-center rounded-[2px] text-[var(--omeu-sec-900)] hover:bg-[var(--omeu-blush)] omeu-focus"
              >
                <img src={closeIcon} alt="" className="size-[18px] omeu-icon-tint" />
              </button>
            </div>

            <DiscoveryBookingForm
              initialService={initialService}
              controlledMode={mode}
              onModeChange={setMode}
              onCancel={onClose}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

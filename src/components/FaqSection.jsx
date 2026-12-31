import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import addCircleIcon from '../assets/add-circle.svg'
import { FAQ_ITEMS } from '../data/omeuData'
import BlurReveal from './BlurReveal'

export default function FaqSection() {
  const [openId, setOpenId] = useState(null)

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <section id="faq" className="mx-auto max-w-[1440px] px-5 pt-20 sm:px-6 sm:pt-24 lg:px-[66px] lg:pt-[180px]">
      <BlurReveal yOffset={18} blurAmount={14} className="max-w-[533px] space-y-[18px] sm:space-y-[24px]">
        <h2 className="font-playfair-display text-[40px] sm:text-[64px] lg:text-[80px] font-normal leading-[0.954] tracking-[-0.06em] text-[var(--omeu-deep)]">
          FAQ’S
        </h2>
        <p className="max-w-[486px] text-[16px] sm:text-[20px] font-light leading-[1.3] sm:leading-[1.268] tracking-[-0.05em] sm:tracking-[-0.06em] text-[var(--omeu-sec-900)]">
          Answers to common questions about working with Omeu HQ.
        </p>
      </BlurReveal>

      <div className="mt-10 sm:mt-[56px] lg:mt-[100px] lg:ml-[277px] flex w-full max-w-[765px] flex-col gap-4 sm:gap-[24px]">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openId === item.id
          return (
            <BlurReveal key={item.id} delay={idx * 0.05} yOffset={16} blurAmount={12}>
              <div
                className="border-b border-[var(--omeu-border)] shadow-[0px_0px_30px_0px_rgba(0,0,0,0.05)] transition-colors"
                style={{ backgroundColor: 'rgba(var(--omeu-surface-rgb), 0.45)' }}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex min-h-[66px] w-full items-center justify-between gap-4 px-3 py-3 pr-6 text-left omeu-focus"
                >
                  <span className="text-[16px] font-normal leading-normal tracking-[-0.04em] text-[var(--omeu-secondary)] transition-colors">
                    {item.question}
                  </span>
                  <img
                    src={addCircleIcon}
                    alt=""
                    className={`size-[24px] shrink-0 transition-transform duration-200 omeu-icon-tint ${
                      isOpen ? 'rotate-45' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="px-4 pb-6 pt-1 text-[16px] font-light leading-[1.45] tracking-[-0.03em] text-[var(--omeu-sec-900)]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </BlurReveal>
          )
        })}
      </div>
    </section>
  )
}

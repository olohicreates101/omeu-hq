import { useState, useRef, useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import altArrowDown from '../assets/alt-arrow-down.svg'
import GoogleMeetIcon from './GoogleMeetIcon'

const WORK_SUBLINKS = [
  { id: 'all', label: 'All Selected Projects', clickable: true },
  { id: 'audits', label: 'Product Audits', clickable: false },
  { id: 'discovery', label: 'Product Discovery', clickable: false },
  { id: 'design', label: 'Product Design', clickable: true },
]

function ThemeIcon({ isDark }) {
  if (isDark) {
    return (
      <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path strokeLinecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
    </svg>
  )
}

export default function Navbar({
  isDark,
  onToggleTheme,
  currentView,
  onNavigateHomeSection,
  onOpenServicesPage,
  onSelectWorkCategory,
  onBookCall,
}) {
  const [workOpen, setWorkOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setWorkOpen(false)
      }
    }
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setWorkOpen(false)
        setMobileOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleEsc)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleEsc)
    }
  }, [])

  const handleWorkPick = (catId) => {
    setWorkOpen(false)
    setMobileOpen(false)
    onSelectWorkCategory(catId)
    onNavigateHomeSection('projects')
  }

  return (
    <header className="sticky top-0 z-40 w-full bg-[var(--omeu-canvas)] shadow-[0px_0px_15px_rgba(0,0,0,0.05)] transition-colors duration-300">
      <div className="mx-auto flex h-[66px] max-w-[1440px] items-center justify-between px-6 lg:px-[60px]">
        <button
          type="button"
          onClick={() => onNavigateHomeSection('top')}
          className="font-playfair-wordmark text-[24px] font-bold leading-none text-[var(--omeu-title)] omeu-focus"
        >
          O; HQ
        </button>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center gap-[32px]" aria-label="Primary navigation">
          <div className="flex items-center gap-[12px]">
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setWorkOpen((prev) => !prev)}
                aria-expanded={workOpen}
                className="flex h-[44px] items-center justify-center gap-[8px] p-[12px] text-[16px] font-light tracking-[-0.06em] text-[var(--omeu-secondary)] transition-colors hover:text-[var(--omeu-title)] omeu-focus"
              >
                <span>Work</span>
                <img
                  src={altArrowDown}
                  alt=""
                  className={`size-[18px] transition-transform duration-200 omeu-icon-tint ${workOpen ? 'rotate-180' : ''}`}
                />
              </button>

              <AnimatePresence>
                {workOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-0 top-full mt-1 w-56 rounded-[2px] border border-[var(--omeu-border)] bg-[var(--omeu-canvas)] p-1.5 shadow-[0px_12px_30px_rgba(0,0,0,0.14)]"
                  >
                    {WORK_SUBLINKS.map((item) =>
                      item.clickable ? (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleWorkPick(item.id)}
                          className="block w-full rounded-[2px] px-3 py-2 text-left text-[14px] font-normal tracking-[-0.02em] text-[var(--omeu-sec-900)] transition-colors hover:bg-[var(--omeu-blush)] hover:text-[var(--omeu-title)]"
                        >
                          {item.label}
                        </button>
                      ) : (
                        <div
                          key={item.id}
                          aria-disabled="true"
                          className="flex w-full cursor-not-allowed select-none items-center justify-between rounded-[2px] px-3 py-2 text-left text-[14px] font-light tracking-[-0.02em] text-[var(--omeu-secondary)] opacity-55"
                        >
                          <span>{item.label}</span>
                          <span className="text-[11px] tracking-normal text-[var(--omeu-pri-200)]">
                            Soon
                          </span>
                        </div>
                      )
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={onOpenServicesPage}
              className={`relative flex h-[44px] items-center justify-center p-[12px] text-[16px] tracking-[-0.06em] transition-colors omeu-focus ${
                currentView === 'services'
                  ? 'font-normal text-[var(--omeu-title)]'
                  : 'font-light text-[var(--omeu-secondary)] hover:text-[var(--omeu-title)]'
              }`}
            >
              <span>Services</span>
              {currentView === 'services' && (
                <span className="absolute bottom-2 left-1/2 h-[2px] w-5 -translate-x-1/2 bg-[var(--omeu-title)]" />
              )}
            </button>
            <button
              type="button"
              onClick={() => onNavigateHomeSection('services')}
              className="flex h-[44px] items-center justify-center p-[12px] text-[16px] font-light tracking-[-0.06em] text-[var(--omeu-secondary)] transition-colors hover:text-[var(--omeu-title)] omeu-focus"
            >
              Pricing
            </button>
          </div>

          <div className="flex items-center gap-[12px]">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Light mode' : 'Dark mode'}
              className="flex size-[44px] items-center justify-center rounded-[2px] border border-[var(--omeu-border)] bg-[var(--omeu-surface)] text-[var(--omeu-title)] transition-colors hover:bg-[var(--omeu-blush)] omeu-focus"
            >
              <ThemeIcon isDark={isDark} />
            </button>

            <button
              type="button"
              onClick={() => onBookCall('Discovery Call')}
              className="flex h-[44px] min-w-[219px] shrink-0 items-center justify-center gap-[8px] rounded-[2px] bg-[var(--omeu-primary)] px-[22px] py-[12px] text-[16px] font-normal tracking-[-0.06em] text-[var(--omeu-on-primary)] transition-colors hover:bg-[var(--omeu-primary-hover)] omeu-focus"
            >
              <span className="whitespace-nowrap">Book a Discovery Call</span>
              <GoogleMeetIcon dotVariant="dark" />
            </button>
          </div>
        </nav>

        {/* Mobile theme + menu toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex size-[38px] items-center justify-center rounded-[2px] border border-[var(--omeu-border)] bg-[var(--omeu-surface)] text-[var(--omeu-title)] omeu-focus"
          >
            <ThemeIcon isDark={isDark} />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="rounded-[2px] border border-[var(--omeu-border)] px-3 py-2 text-[14px] font-medium text-[var(--omeu-title)] omeu-focus"
          >
            {mobileOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[var(--omeu-border)] bg-[var(--omeu-canvas)] md:hidden"
          >
            <div className="flex flex-col gap-2 px-6 py-4">
              <button
                type="button"
                onClick={() => handleWorkPick('all')}
                className="py-2 text-left text-[16px] font-light text-[var(--omeu-sec-900)] hover:text-[var(--omeu-title)]"
              >
                Work
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenServicesPage()
                }}
                className="py-2 text-left text-[16px] font-light text-[var(--omeu-sec-900)] hover:text-[var(--omeu-title)]"
              >
                Services
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onNavigateHomeSection('services')
                }}
                className="py-2 text-left text-[16px] font-light text-[var(--omeu-sec-900)] hover:text-[var(--omeu-title)]"
              >
                Pricing
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onBookCall('Discovery Call')
                }}
                className="mt-2 flex h-[44px] items-center justify-center gap-[8px] rounded-[2px] bg-[var(--omeu-primary)] px-[24px] text-[16px] text-[var(--omeu-on-primary)]"
              >
                <span>Book a Discovery Call</span>
                <GoogleMeetIcon dotVariant="dark" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

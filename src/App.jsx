import { useState, useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ProjectsSection from './components/ProjectsSection'
import PricingSection from './components/PricingSection'
import ManifestoSection from './components/ManifestoSection'
import FaqSection from './components/FaqSection'
import ServicesPage from './components/ServicesPage'
import LegalPage from './components/LegalPage'
import { LEGAL_POLICIES } from './data/legalPolicies'
import FooterSection from './components/FooterSection'
import AskOmeuWidget from './components/AskOmeuWidget'
import BookingModal from './components/BookingModal'
import ProgressiveEdgeBlur from './components/ProgressiveEdgeBlur'

function parseLegalHash() {
  if (typeof window === 'undefined') return null
  const hash = window.location.hash || ''
  const match = hash.match(/^#?\/legal\/([a-z0-9-]+)\/?$/i)
  if (!match) return null
  const candidate = match[1].toLowerCase()
  const found = LEGAL_POLICIES.find((p) => p.slug === candidate)
  return found ? found.slug : null
}

function clearHash() {
  if (typeof window === 'undefined') return
  if (window.location.hash) {
    window.history.replaceState(null, '', window.location.pathname + window.location.search)
  }
}

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    try {
      const saved = localStorage.getItem('omeu-theme')
      if (saved === 'dark') return true
      if (saved === 'light') return false
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
    } catch {
      return false
    }
  })

  const initialLegal = parseLegalHash()
  const [currentView, setCurrentView] = useState(initialLegal ? 'legal' : 'home')
  const [activeLegalSlug, setActiveLegalSlug] = useState(initialLegal || 'privacy-policy')
  const [selectedServiceId, setSelectedServiceId] = useState(null)
  const [chatOpen, setChatOpen] = useState(false)
  const [activeProjectFilter, setActiveProjectFilter] = useState('all')
  const [currency, setCurrency] = useState('usd')
  const [bookingState, setBookingState] = useState({ open: false, service: 'Discovery Call', mode: 'cal' })

  useEffect(() => {
    const onHashChange = () => {
      const slug = parseLegalHash()
      if (slug) {
        setActiveLegalSlug(slug)
        setCurrentView('legal')
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    try {
      localStorage.setItem('omeu-theme', isDark ? 'dark' : 'light')
    } catch {
      // ignore storage errors
    }
  }, [isDark])

  const scrollToElement = (id) => {
    setTimeout(() => {
      if (id === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 60)
  }

  const handleNavigateHomeSection = (sectionId = 'top') => {
    clearHash()
    setCurrentView('home')
    scrollToElement(sectionId)
  }

  const handleOpenServicesPage = () => {
    clearHash()
    setCurrentView('services')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleOpenLegalPage = (slug = 'privacy-policy') => {
    setActiveLegalSlug(slug)
    setCurrentView('legal')
    if (typeof window !== 'undefined') {
      window.location.hash = `#/legal/${slug}`
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSelectHeroService = (serviceId) => {
    setSelectedServiceId(serviceId)
    if (serviceId) setChatOpen(true)
  }

  const handleOpenBooking = (serviceLabel = 'Discovery Call', mode = 'cal') => {
    setBookingState({ open: true, service: serviceLabel, mode })
  }

  const handleJumpToProjects = (action = {}) => {
    setCurrentView('home')
    if (action.category) {
      setActiveProjectFilter(action.category)
    } else if (action.projectId) {
      setActiveProjectFilter('all')
    }
    const targetId = action.projectId ? `project-${action.projectId}` : 'projects'
    scrollToElement(targetId)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[var(--omeu-canvas)] text-[var(--omeu-sec-900)] transition-colors duration-300">
        <Navbar
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          currentView={currentView}
          onNavigateHomeSection={handleNavigateHomeSection}
          onOpenServicesPage={handleOpenServicesPage}
          onSelectWorkCategory={(cat) => setActiveProjectFilter(cat)}
          onBookCall={handleOpenBooking}
        />

        <main>
          {currentView === 'services' ? (
            <ServicesPage
              currency={currency}
              onChangeCurrency={setCurrency}
              onBackHome={() => handleNavigateHomeSection('top')}
              onBookCall={handleOpenBooking}
            />
          ) : currentView === 'legal' ? (
            <LegalPage
              activeSlug={activeLegalSlug}
              onSelectPolicy={handleOpenLegalPage}
              onBackHome={() => handleNavigateHomeSection('top')}
              onViewPricing={() => handleNavigateHomeSection('services')}
            />
          ) : (
            <>
              <HeroSection
                isDark={isDark}
                selectedServiceId={selectedServiceId}
                onSelectService={handleSelectHeroService}
                onExploreWork={() => handleNavigateHomeSection('projects')}
                onBookCall={handleOpenBooking}
              />

              <ProjectsSection
                activeFilter={activeProjectFilter}
                onChangeFilter={setActiveProjectFilter}
                onBookCall={handleOpenBooking}
              />

              <PricingSection
                currency={currency}
                onChangeCurrency={setCurrency}
                onBookCall={handleOpenBooking}
                onOpenLegalPage={handleOpenLegalPage}
              />

              <ManifestoSection />

              <FaqSection />
            </>
          )}
        </main>

        <FooterSection
          isDark={isDark}
          onBookCall={handleOpenBooking}
          onNavigateHomeSection={handleNavigateHomeSection}
          onOpenServicesPage={handleOpenServicesPage}
          onOpenLegalPage={handleOpenLegalPage}
        />

        <AskOmeuWidget
          isOpen={chatOpen}
          onToggle={() => setChatOpen((prev) => !prev)}
          selectedServiceId={selectedServiceId}
          onSelectService={setSelectedServiceId}
          onOpenServicesPage={handleOpenServicesPage}
          onJumpToProjects={handleJumpToProjects}
        />

        <ProgressiveEdgeBlur />

        <BookingModal
          isOpen={bookingState.open}
          initialService={bookingState.service}
          initialMode={bookingState.mode}
          onClose={() => setBookingState((prev) => ({ ...prev, open: false }))}
        />
      </div>
    </MotionConfig>
  )
}

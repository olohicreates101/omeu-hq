import { useState, useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ProjectsSection from './components/ProjectsSection'
import PricingSection from './components/PricingSection'
import ManifestoSection from './components/ManifestoSection'
import FaqSection from './components/FaqSection'
import ServicesPage from './components/ServicesPage'
import FooterSection from './components/FooterSection'
import AskOmeuWidget from './components/AskOmeuWidget'
import BookingModal from './components/BookingModal'
import ProgressiveEdgeBlur from './components/ProgressiveEdgeBlur'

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

  const [currentView, setCurrentView] = useState('home')
  const [selectedServiceId, setSelectedServiceId] = useState(null)
  const [chatOpen, setChatOpen] = useState(false)
  const [activeProjectFilter, setActiveProjectFilter] = useState('all')
  const [currency, setCurrency] = useState('usd')
  const [bookingState, setBookingState] = useState({ open: false, service: 'Discovery Call', mode: 'cal' })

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
    setCurrentView('home')
    scrollToElement(sectionId)
  }

  const handleOpenServicesPage = () => {
    setCurrentView('services')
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

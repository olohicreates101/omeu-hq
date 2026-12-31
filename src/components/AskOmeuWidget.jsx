import { useState, useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import chatRoundIcon from '../assets/chat-round.svg'
import askStarsIcon from '../assets/ask-stars.svg'
import closeIcon from '../assets/close-icon.svg'
import sendPlainIcon from '../assets/send-plain.svg'
import { HERO_SERVICES } from '../data/omeuData'
import { buildServiceReply, generateOmeuReply, SERVICE_SUMMARIES } from '../data/omeuChatEngine'
import GoogleMeetIcon from './GoogleMeetIcon'
import DiscoveryBookingForm from './DiscoveryBookingForm'

function AssistantBubble({ children, widthClass = 'max-w-[356px]' }) {
  return (
    <div className="flex w-full items-end justify-end">
      <div
        className={`relative rounded-[2px] bg-[#5c1d24] px-[18px] py-[14px] text-[#fefefe] ${widthClass}`}
      >
        {children}
      </div>
    </div>
  )
}

function UserBubble({ text }) {
  return (
    <div className="flex w-full items-start justify-start">
      <div className="max-w-[88%] sm:max-w-[320px] rounded-[2px] border border-[var(--omeu-border)] bg-[var(--omeu-surface)] px-3.5 py-2 sm:px-4 sm:py-2.5 text-[14px] sm:text-[15px] leading-[20px] sm:leading-[21px] tracking-[-0.03em] text-[var(--omeu-deep)] break-words">
        {text}
      </div>
    </div>
  )
}

function getSlicedParagraphs(paragraphs, visibleChars) {
  let remaining = visibleChars
  return paragraphs
    .map((p) => {
      if (remaining <= 0) return ''
      const slice = p.slice(0, remaining)
      remaining -= p.length
      return slice
    })
    .filter((p) => p.length > 0)
}

function StreamingAssistantBubble({ msg, isStreaming, onAction }) {
  const fullTextLength = msg.paragraphs.reduce((acc, p) => acc + p.length, 0)
  const displayedParagraphs = isStreaming
    ? getSlicedParagraphs(msg.paragraphs, msg.typedChars ?? fullTextLength)
    : msg.paragraphs

  return (
    <AssistantBubble widthClass="max-w-[92%] sm:max-w-[390px]">
      <div className="space-y-2.5 sm:space-y-3 whitespace-pre-line text-[14px] sm:text-[15px] leading-[21px] sm:leading-[22px] tracking-[-0.03em] break-words">
        {displayedParagraphs.map((p, idx) => {
          const isLastVisible = idx === displayedParagraphs.length - 1
          return (
            <p key={idx}>
              {p}
              {isStreaming && isLastVisible && (
                <span
                  aria-hidden="true"
                  className="ml-0.5 inline-block h-[14px] w-[2px] translate-y-[2px] animate-pulse bg-[#fdfbf7]/85"
                />
              )}
            </p>
          )
        })}
        {!isStreaming && msg.ctaPrompt && <p className="font-semibold">{msg.ctaPrompt}</p>}
      </div>

      {!isStreaming && msg.actions && msg.actions.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
          className="mt-3.5 sm:mt-4 flex flex-wrap gap-2"
        >
          {msg.actions.map((action) => (
            <button
              key={action.label}
              type="button"
              onClick={() => onAction(action)}
              className={`inline-flex min-h-[36px] sm:h-[40px] items-center justify-center gap-[8px] rounded-[2px] px-3 py-1.5 sm:px-[16px] text-[13px] sm:text-[14px] font-normal tracking-[-0.03em] sm:tracking-[-0.04em] transition-colors omeu-focus ${
                action.type === 'book'
                  ? 'bg-[#f5f5f5] text-[#5c1d24] hover:bg-[#efe8e9]'
                  : 'border border-[#fdfbf7]/30 bg-transparent text-[#fdfbf7] hover:bg-[#fdfbf7]/10'
              }`}
            >
              <span>{action.label}</span>
              {action.type === 'book' && <GoogleMeetIcon dotVariant="light" className="size-4 sm:size-5" />}
            </button>
          ))}
        </motion.div>
      )}
    </AssistantBubble>
  )
}

export default function AskOmeuWidget({
  isOpen,
  onToggle,
  selectedServiceId,
  onSelectService,
  onOpenServicesPage,
  onJumpToProjects,
}) {
  const prefersReducedMotion = useReducedMotion()
  const [activeTab, setActiveTab] = useState('chat') // 'chat' | 'cal' | 'brief'
  const [bookingFocus, setBookingFocus] = useState('Discovery Call')
  const [messages, setMessages] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [streamingMsgId, setStreamingMsgId] = useState(null)
  const [lastTopic, setLastTopic] = useState(null)
  const [lastDomain, setLastDomain] = useState(null)
  const [lastStage, setLastStage] = useState(null)
  const [isNearTrigger, setIsNearTrigger] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const triggerRef = useRef(null)
  const scrollEndRef = useRef(null)
  const lastSyncedServiceRef = useRef(null)
  const replyTimerRef = useRef(null)
  const streamIntervalRef = useRef(null)

  const clearTimers = () => {
    if (replyTimerRef.current) {
      clearTimeout(replyTimerRef.current)
      replyTimerRef.current = null
    }
    if (streamIntervalRef.current) {
      clearInterval(streamIntervalRef.current)
      streamIntervalRef.current = null
    }
  }

  useEffect(() => {
    return () => clearTimers()
  }, [])

  const appendAndStreamReply = (reply) => {
    if (!reply) return
    if (reply.topicId !== undefined) setLastTopic(reply.topicId)
    if (reply.domain) setLastDomain(reply.domain)
    if (reply.stage) setLastStage(reply.stage)

    const totalChars = reply.paragraphs.reduce((sum, p) => sum + p.length, 0)
    if (prefersReducedMotion || totalChars === 0) {
      setMessages((prev) => [...prev, reply])
      setIsTyping(false)
      setStreamingMsgId(null)
      return
    }

    setIsTyping(false)
    setStreamingMsgId(reply.id)
    setMessages((prev) => [...prev, { ...reply, typedChars: 0 }])

    let current = 0
    if (streamIntervalRef.current) clearInterval(streamIntervalRef.current)
    streamIntervalRef.current = setInterval(() => {
      current = Math.min(totalChars, current + 4)
      setMessages((prev) =>
        prev.map((m) => (m.id === reply.id ? { ...m, typedChars: current } : m))
      )
      if (current >= totalChars) {
        clearInterval(streamIntervalRef.current)
        streamIntervalRef.current = null
        setStreamingMsgId(null)
      }
    }, 18)
  }

  // Detect cursor proximity to the Ask Omeu HQ trigger for the stars wiggle + orbiting light
  useEffect(() => {
    if (prefersReducedMotion) return
    const handlePointerMove = (e) => {
      const el = triggerRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const distance = Math.hypot(e.clientX - cx, e.clientY - cy)
      setIsNearTrigger(distance < 170)
    }
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [prefersReducedMotion])

  // Sync clicks from the Hero spiral into the conversation log
  useEffect(() => {
    if (!selectedServiceId || selectedServiceId === lastSyncedServiceRef.current) return
    lastSyncedServiceRef.current = selectedServiceId
    const service = HERO_SERVICES.find((s) => s.id === selectedServiceId)
    const reply = buildServiceReply(selectedServiceId)
    if (!service || !reply) return

    clearTimers()
    setMessages((prev) => [
      ...prev,
      { id: `user-svc-${Date.now()}`, sender: 'user', text: `Tell me about ${service.label}` },
    ])
    setIsTyping(true)
    replyTimerRef.current = setTimeout(() => {
      appendAndStreamReply(reply)
    }, 320)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedServiceId])

  useEffect(() => {
    if (isOpen && scrollEndRef.current) {
      scrollEndRef.current.scrollIntoView({
        behavior: streamingMsgId ? 'auto' : 'smooth',
        block: 'end',
      })
    }
  }, [messages, isOpen, isTyping, streamingMsgId])

  const isBusy = isTyping || Boolean(streamingMsgId)

  const sendUserMessage = (rawText) => {
    const trimmed = rawText.trim()
    if (!trimmed || isBusy) return

    clearTimers()
    const userMsg = { id: `user-${Date.now()}`, sender: 'user', text: trimmed }
    setMessages((prev) => [...prev, userMsg])
    setInputValue('')
    setIsTyping(true)

    replyTimerRef.current = setTimeout(() => {
      const reply = generateOmeuReply(trimmed, { lastTopic, lastDomain, lastStage })
      appendAndStreamReply(reply)
    }, 380)
  }

  const handleServiceCardClick = (svc) => {
    if (isBusy) return
    const reply = buildServiceReply(svc.id)
    if (!reply) return
    clearTimers()
    setMessages((prev) => [
      ...prev,
      { id: `user-svc-${Date.now()}`, sender: 'user', text: `Explore ${svc.title} (${svc.timeline})` },
    ])
    setIsTyping(true)
    replyTimerRef.current = setTimeout(() => {
      appendAndStreamReply(reply)
    }, 320)
  }

  const handleAction = (action) => {
    if (action.type === 'book') {
      setBookingFocus(action.service || 'Discovery Call')
      setActiveTab('cal')
      return
    }
    if (action.type === 'brief') {
      setBookingFocus(action.service || 'Discovery Call')
      setActiveTab('brief')
      return
    }
    if (action.type === 'services') {
      if (isOpen) onToggle()
      onOpenServicesPage()
    } else if (action.type === 'projects') {
      if (isOpen) onToggle()
      onJumpToProjects(action)
    }
  }

  const handleReset = () => {
    clearTimers()
    lastSyncedServiceRef.current = null
    setMessages([])
    setLastTopic(null)
    setLastDomain(null)
    setLastStage(null)
    setIsTyping(false)
    setStreamingMsgId(null)
    setActiveTab('chat')
    onSelectService(null)
  }

  const starsActive = (isNearTrigger || isHovered) && !prefersReducedMotion

  const lastMessage = messages[messages.length - 1]
  const activeSuggestions =
    lastMessage?.sender === 'assistant' && lastMessage.suggestions?.length
      ? lastMessage.suggestions
      : []

  return (
    <div className="fixed bottom-3 right-3 z-40 flex flex-col items-end gap-2.5 sm:bottom-7 sm:right-8 sm:gap-3">
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ opacity: 0, y: 16, scale: 0.97, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: 12, scale: 0.97, filter: 'blur(6px)' }}
            transition={{ duration: 0.22 }}
            aria-label="Ask Omeu HQ Assistant"
            className="flex w-[calc(100vw-1.5rem)] sm:w-[calc(100vw-2.5rem)] max-w-[596px] max-h-[calc(100dvh-6.25rem)] sm:max-h-[78vh] flex-col rounded-[2px] border border-[var(--omeu-border)] shadow-[0px_20px_50px_rgba(0,0,0,0.22)] backdrop-blur-md"
            style={{ backgroundColor: 'rgba(var(--omeu-canvas-rgb), 0.97)' }}
          >
            {/* Header: Logo left, core mode buttons centered, Clear + Close right */}
            <div className="grid grid-cols-[auto_1fr_auto] sm:grid-cols-[1fr_auto_1fr] items-center gap-1.5 sm:gap-2 border-b border-[var(--omeu-border)] px-3 py-2.5 sm:px-5 sm:py-3">
              <div className="flex items-center justify-start">
                <span className="font-playfair-wordmark text-[15px] sm:text-[18px] font-bold text-[var(--omeu-title)] shrink-0">
                  O; HQ
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Assistant mode"
                className="justify-self-center flex items-center justify-center gap-0.5 sm:gap-1 rounded-[2px] bg-[var(--omeu-surface)] p-0.5 text-[11.5px] sm:text-[13px]"
              >
                {[
                  { id: 'chat', label: 'Ask' },
                  { id: 'cal', label: 'Book Call' },
                  { id: 'brief', label: 'Brief' },
                ].map((tab) => {
                  const isActive = activeTab === tab.id
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className={`whitespace-nowrap rounded-[2px] px-2 sm:px-3 py-1 transition-colors omeu-focus ${
                        isActive
                          ? 'bg-[var(--omeu-primary)] font-medium text-[var(--omeu-on-primary)]'
                          : 'font-light text-[var(--omeu-sec-900)] hover:text-[var(--omeu-title)]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  )
                })}
              </div>

              <div className="flex items-center justify-end gap-1 sm:gap-1.5 shrink-0">
                {activeTab === 'chat' && messages.length > 0 && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-[2px] px-1.5 sm:px-2 py-1 text-[11.5px] sm:text-[12px] text-[var(--omeu-sec-800)] transition-colors hover:bg-[var(--omeu-blush)] hover:text-[var(--omeu-title)] omeu-focus"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={onToggle}
                  aria-label="Close Ask Omeu HQ"
                  className="flex size-[28px] sm:size-[30px] items-center justify-center rounded-[2px] text-[var(--omeu-sec-900)] transition-colors hover:bg-[var(--omeu-blush)] omeu-focus"
                >
                  <img src={closeIcon} alt="" className="size-[15px] sm:size-[16px] omeu-icon-tint" />
                </button>
              </div>
            </div>

            {activeTab !== 'chat' ? (
              <div className="flex-1 overflow-y-auto p-3.5 sm:p-5">
                <DiscoveryBookingForm
                  compact
                  hideTabs
                  initialService={bookingFocus}
                  controlledMode={activeTab === 'cal' ? 'cal' : 'brief'}
                  onModeChange={(next) => setActiveTab(next === 'cal' ? 'cal' : 'brief')}
                />
              </div>
            ) : (
              <>
            {/* Scrollable Chat Thread */}
            <div className="flex flex-1 flex-col space-y-3 sm:space-y-[14px] overflow-y-auto p-3.5 sm:p-6">
              {messages.length === 0 && (
                <div className="flex flex-col gap-3.5 sm:gap-5">
                  <div className="space-y-1 sm:space-y-1.5">
                    <h3 className="font-playfair-display text-[20px] font-normal leading-[1.18] tracking-[-0.04em] text-[var(--omeu-title)] sm:text-[26px]">
                      What product decision are we solving?
                    </h3>
                    <p className="text-[12.5px] sm:text-[13px] font-light leading-[1.45] tracking-[-0.02em] text-[var(--omeu-sec-800)]">
                      Select an engagement for scope &amp; timelines, or ask anything below.
                    </p>
                  </div>

                  {/* Clean Editorial Services, Scope & Timelines List */}
                  <div className="w-full divide-y divide-[var(--omeu-border)]">
                    {SERVICE_SUMMARIES.map((svc) => (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => handleServiceCardClick(svc)}
                        className="group flex w-full items-start justify-between gap-2 sm:gap-4 px-1 sm:px-2 py-2 sm:py-2.5 text-left transition-colors hover:bg-[var(--omeu-surface)] omeu-focus"
                      >
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                            <span className="text-[11px] font-normal tracking-[0.04em] text-[var(--omeu-sec-800)]">
                              {svc.num}
                            </span>
                            <span className="text-[13px] sm:text-[14px] font-medium tracking-[-0.02em] text-[var(--omeu-deep)] group-hover:text-[var(--omeu-title)]">
                              {svc.title}
                            </span>
                            <span className="text-[11.5px] sm:text-[12px] font-light text-[var(--omeu-sec-800)]">
                              {svc.price}
                            </span>
                          </div>
                          <p className="pl-[20px] sm:pl-[22px] text-[11.5px] sm:text-[12px] font-light leading-[1.35] text-[var(--omeu-sec-800)]">
                            {svc.summary}
                          </p>
                        </div>
                        <span className="shrink-0 pt-0.5 text-[11px] sm:text-[12px] font-normal tracking-[-0.01em] text-[var(--omeu-pri-300)] group-hover:text-[var(--omeu-title)]">
                          {svc.timeline}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((msg) => {
                if (msg.sender === 'user') {
                  return (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.16 }}
                    >
                      <UserBubble text={msg.text} />
                    </motion.div>
                  )
                }

                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 8, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.22 }}
                  >
                    <StreamingAssistantBubble
                      msg={msg}
                      isStreaming={msg.id === streamingMsgId}
                      onAction={handleAction}
                    />
                  </motion.div>
                )
              })}

              {activeSuggestions.length > 0 && !isBusy && (
                <div className="flex flex-wrap justify-end gap-1.5 pt-1">
                  {activeSuggestions.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => sendUserMessage(q)}
                      className="rounded-[2px] border border-[var(--omeu-border)] bg-[var(--omeu-surface-elevated)] px-3 py-1.5 text-[12px] text-[var(--omeu-sec-900)] transition-colors hover:border-[var(--omeu-primary)] hover:text-[var(--omeu-title)] omeu-focus"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

              {isTyping && (
                <div className="flex justify-end">
                  <div className="inline-flex items-center gap-1 rounded-[2px] bg-[#5c1d24] px-3.5 py-2 text-[13px] text-[#fdfbf7]">
                    <span className="size-1.5 rounded-full bg-[#fdfbf7]/80 animate-bounce [animation-delay:-0.25s]" />
                    <span className="size-1.5 rounded-full bg-[#fdfbf7]/80 animate-bounce [animation-delay:-0.12s]" />
                    <span className="size-1.5 rounded-full bg-[#fdfbf7]/80 animate-bounce" />
                  </div>
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Functional Message Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                sendUserMessage(inputValue)
              }}
              className="flex items-center gap-2 border-t border-[var(--omeu-border)] p-2.5 sm:px-4 sm:py-3"
              style={{ backgroundColor: 'rgba(var(--omeu-surface-elevated-rgb), 0.92)' }}
            >
              <div className="relative min-w-0 flex-1 overflow-hidden rounded-[2px] bg-[var(--omeu-border)] p-[1.5px] shadow-[0_0_18px_rgba(155,52,64,0.14)] focus-within:shadow-[0_0_24px_rgba(180,68,82,0.32)] transition-shadow duration-300">
                {!prefersReducedMotion && (
                  <motion.div
                    aria-hidden="true"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 4.5,
                      ease: 'linear',
                      repeat: Infinity,
                    }}
                    className="pointer-events-none absolute left-1/2 top-1/2 size-[640px] -translate-x-1/2 -translate-y-1/2"
                    style={{
                      background:
                        'conic-gradient(from 0deg, transparent 0deg, rgba(227,125,137,0.75) 28deg, rgba(255,224,228,0.95) 55deg, rgba(155,52,64,0.65) 95deg, transparent 145deg, transparent 210deg, rgba(227,125,137,0.45) 245deg, rgba(255,224,228,0.7) 275deg, transparent 325deg, transparent 360deg)',
                    }}
                  />
                )}
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask anything about Omeu HQ..."
                  aria-label="Ask Omeu HQ a question"
                  className="relative z-10 h-[38px] sm:h-[40px] w-full rounded-[1px] bg-[var(--omeu-canvas)] px-3 sm:px-3.5 text-[16px] tracking-[-0.02em] text-[var(--omeu-deep)] placeholder:text-[var(--omeu-secondary)] focus:outline-none sm:text-[14px]"
                />
              </div>
              <button
                type="submit"
                disabled={!inputValue.trim() || isBusy}
                aria-label="Send message"
                className="inline-flex h-[40px] sm:h-[42px] shrink-0 items-center justify-center gap-1.5 sm:gap-2 rounded-[2px] bg-[var(--omeu-primary)] px-3 sm:px-4 text-[13.5px] sm:text-[14px] font-normal text-[var(--omeu-on-primary)] transition-colors hover:bg-[var(--omeu-primary-hover)] disabled:cursor-not-allowed disabled:opacity-50 omeu-focus"
              >
                <span className="whitespace-nowrap">Send</span>
                <img src={sendPlainIcon} alt="" className="size-[16px] sm:size-[18px] shrink-0" />
              </button>
            </form>
              </>
            )}
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Floating Ask Omeu HQ Trigger Button with Orbiting Light + Wiggling Stars */}
      <div
        ref={triggerRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative h-[64px] w-[193px]"
      >
        {/* Orbiting ambient light orb moving around the button */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            animate={{
              x: [-6, 88, 168, 88, -6],
              y: [14, 6, 18, 42, 14],
              opacity: starsActive ? [0.75, 1, 0.75] : [0.45, 0.7, 0.45],
              scale: starsActive ? [1.05, 1.25, 1.05] : [0.95, 1.1, 0.95],
            }}
            transition={{
              duration: starsActive ? 2.2 : 3.8,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="pointer-events-none absolute left-0 top-0 h-[36px] w-[36px] rounded-full bg-[#e37d89]/65 blur-[14px]"
          />
        )}

        {/* Proximity-wiggling stars */}
        <motion.img
          src={askStarsIcon}
          alt=""
          aria-hidden="true"
          animate={
            starsActive
              ? {
                  rotate: [0, -16, 16, -12, 12, -5, 0],
                  scale: [1, 1.2, 1.12, 1.2, 1.08, 1],
                  y: [0, -2.5, 0, -2, 0],
                }
              : { rotate: 0, scale: 1, y: 0 }
          }
          transition={
            starsActive
              ? { duration: 0.85, repeat: Infinity, repeatDelay: 0.2, ease: 'easeInOut' }
              : { duration: 0.25, ease: 'easeOut' }
          }
          className="pointer-events-none absolute left-[169px] top-0 z-20 size-[24px] select-none origin-center omeu-icon-tint"
        />

        {/* Clipped rotating perimeter light rim around the Ask Omeu HQ button */}
        <div
          className={`relative top-[20px] inline-flex overflow-hidden rounded-[3px] p-[1.5px] transition-shadow duration-300 ${
            starsActive
              ? 'shadow-[0_0_28px_rgba(180,68,82,0.6),0_10px_28px_rgba(92,29,36,0.35)]'
              : 'shadow-[0_0_16px_rgba(155,52,64,0.35),0_10px_24px_rgba(92,29,36,0.22)]'
          }`}
        >
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{
                duration: starsActive ? 1.8 : 3.2,
                ease: 'linear',
                repeat: Infinity,
              }}
              className="pointer-events-none absolute left-1/2 top-1/2 size-[260px] -translate-x-1/2 -translate-y-1/2"
              style={{
                background:
                  'conic-gradient(from 0deg, transparent 0deg, rgba(255,224,228,0.95) 36deg, rgba(208,92,106,0.9) 85deg, transparent 140deg, transparent 360deg)',
              }}
            />
          )}

          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onToggle}
            aria-expanded={isOpen}
            className="relative z-10 flex h-[44px] items-center justify-center gap-[8px] rounded-[2px] bg-[#5c1d24] px-[24px] py-[12px] text-[16px] font-normal tracking-[-0.04em] text-[#fffffe] transition-colors hover:bg-[#41151a] omeu-focus"
          >
            <span className="whitespace-nowrap">Ask Omeu HQ</span>
            <img src={chatRoundIcon} alt="" className="size-[24px] shrink-0" />
          </motion.button>
        </div>
      </div>
    </div>
  )
}

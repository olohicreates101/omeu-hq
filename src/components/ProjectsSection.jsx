import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import magniferLight from '../assets/magnifer-rounded-light.svg'
import magniferMuted from '../assets/magnifer-rounded-muted.svg'
import { PROJECT_FILTERS, PROJECTS } from '../data/omeuData'
import BlurReveal from './BlurReveal'

export default function ProjectsSection({ activeFilter, onChangeFilter, onBookCall }) {
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    if (!selectedProject) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedProject])

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS.filter((p) => p.featuredOnAll)
      : PROJECTS.filter((p) => p.category === activeFilter)

  return (
    <section id="projects" className="mx-auto max-w-[1440px] px-5 pt-20 sm:px-6 sm:pt-24 lg:px-[60px] lg:pt-[180px]">
      {/* Header + Single-Row Filter Pill Bar matching Figma 560:516 / 560:514 */}
      <div className="flex flex-col-reverse justify-between gap-8 sm:gap-10 lg:flex-row lg:items-end">
        <BlurReveal delay={0.08} yOffset={16} blurAmount={12} className="flex w-full sm:w-auto items-start">
          <div className="flex w-full sm:w-auto sm:inline-flex min-h-[56px] sm:h-[60px] items-center gap-2 sm:gap-[11px] bg-white dark:bg-[var(--omeu-surface-elevated)] p-[6px] sm:p-[8px]">
            {[
              { id: 'all', label: 'All Projects', widthClass: 'flex-1 sm:flex-none sm:w-[135px]' },
              {
                id: 'design',
                label: 'Product Design (1)',
                widthClass: 'flex-[1.35] sm:flex-none sm:w-[192px]',
                icon: PROJECT_FILTERS.find((f) => f.id === 'design')?.icon,
              },
            ].map((filter) => {
              const isActive = activeFilter === filter.id
              const iconSrc =
                filter.id === 'all' ? (isActive ? magniferLight : magniferMuted) : filter.icon

              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => onChangeFilter(filter.id)}
                  aria-pressed={isActive}
                  className={`flex h-[44px] ${filter.widthClass} items-center justify-center gap-1.5 sm:gap-[8px] rounded-[2px] px-2.5 sm:px-[20px] text-[14px] sm:text-[16px] font-normal tracking-[-0.06em] transition-colors omeu-focus ${
                    isActive
                      ? 'bg-[var(--omeu-primary)] text-[#fdfbf7]'
                      : 'bg-[var(--omeu-blush)] text-[var(--omeu-pri-300)] hover:bg-[var(--omeu-blush-hover)] hover:text-[var(--omeu-title)]'
                  }`}
                >
                  <span className="whitespace-nowrap">{filter.label}</span>
                  <img
                    src={iconSrc}
                    alt=""
                    className={`size-[20px] sm:size-[24px] shrink-0 ${
                      isActive && filter.id !== 'all' ? 'brightness-0 invert' : filter.id !== 'all' || !isActive ? 'omeu-icon-tint' : ''
                    }`}
                  />
                </button>
              )
            })}
          </div>
        </BlurReveal>

        <BlurReveal delay={0.04} yOffset={18} blurAmount={14} className="flex w-full max-w-[533px] flex-col items-start gap-[18px] sm:gap-[24px]">
          <h2 className="w-full font-playfair-display text-[38px] sm:text-[64px] lg:text-[80px] font-normal leading-[1.05] tracking-[-0.06em] text-[var(--omeu-deep)] lg:text-right">
            Selected Projects
          </h2>
          <p className="max-w-[454px] text-[16px] sm:text-[20px] font-light leading-[1.18] sm:leading-[1.12] tracking-[-0.05em] sm:tracking-[-0.06em] text-[var(--omeu-sec-900)] lg:text-left">
            Good decisions make better products. Here’s what that looks like in practice.
          </p>
        </BlurReveal>
      </div>

      {/* Project Grid (572:1231) */}
      <div className="mt-10 sm:mt-[64px] lg:mt-[100px] grid grid-cols-1 gap-6 sm:gap-[32px] lg:grid-cols-2 lg:gap-[64px]">
        {filteredProjects.map((project) => (
          <div key={project.id}>
            <article
              id={`project-${project.id}`}
              onClick={() => setSelectedProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setSelectedProject(project)
                }
              }}
              className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden bg-[var(--omeu-surface)] px-5 pt-6 pb-7 sm:px-[30px] sm:pt-[31px] sm:pb-[33px] hover:shadow-[0px_14px_34px_rgba(65,21,26,0.12)] omeu-focus ${
                project.tall ? 'min-h-[520px] sm:min-h-[640px] lg:h-[882px]' : 'min-h-[400px] sm:min-h-[460px] lg:h-[528px]'
              }`}
            >
              {/* Top category badge */}
              <div className="relative z-10 flex justify-end">
                <div className="inline-flex h-[40px] sm:h-[44px] items-center justify-center gap-[8px] rounded-[2px] bg-[var(--omeu-blush)] px-4 sm:px-[20px] text-[14px] sm:text-[16px] font-normal tracking-[-0.04em] text-[var(--omeu-pri-300)]">
                  <span className="whitespace-nowrap">{project.badgeLabel}</span>
                  <img src={project.badgeIcon} alt="" className="size-[20px] sm:size-[24px] shrink-0 omeu-icon-tint" />
                </div>
              </div>

              {/* Center visual */}
              {project.type === 'phone' ? (
                <div className="my-5 sm:my-6 flex flex-1 items-center justify-center">
                  <div className="relative h-[380px] w-[176px] sm:h-[540px] sm:w-[248px] overflow-hidden rounded-[28px] sm:rounded-[37px] border border-[var(--omeu-border)]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="size-full object-cover"
                    />
                  </div>
                </div>
              ) : (
                <div className="mb-4 -mt-8 flex flex-1 items-start justify-start">
                  <img
                    src={project.image}
                    alt=""
                    className="size-[210px] sm:size-[270px] lg:size-[295px] object-contain omeu-icon-tint"
                  />
                </div>
              )}

              {/* Bottom copy with generous bottom breathing room */}
              <div className="max-w-[507px] space-y-[8px] font-light tracking-[-0.04em]">
                <h3 className="text-[22px] sm:text-[24px] leading-[1.268] text-[var(--omeu-title)]">
                  {project.title}
                </h3>
                <p className="text-[16px] sm:text-[18px] leading-[1.268] text-[var(--omeu-sec-800)]">
                  {project.description}
                </p>
              </div>
            </article>
          </div>
        ))}
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: 8, scale: 0.98, filter: 'blur(8px)' }}
              transition={{ duration: 0.24 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="relative max-h-[90vh] w-full max-w-[680px] overflow-y-auto rounded-[2px] border border-[var(--omeu-border)] bg-[var(--omeu-canvas)] p-6 sm:p-10 shadow-[0px_24px_60px_rgba(0,0,0,0.3)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="inline-flex h-[38px] items-center gap-[8px] rounded-[2px] bg-[var(--omeu-blush)] px-4 text-[14px] text-[var(--omeu-pri-300)]">
                  <span>{selectedProject.badgeLabel}</span>
                  <img src={selectedProject.badgeIcon} alt="" className="size-5 omeu-icon-tint" />
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study"
                  className="rounded-[2px] px-3 py-1.5 text-[14px] text-[var(--omeu-sec-900)] hover:bg-[var(--omeu-blush)] hover:text-[var(--omeu-title)] omeu-focus"
                >
                  Close
                </button>
              </div>

              <h3
                id="project-modal-title"
                className="mt-6 font-playfair-display text-[32px] sm:text-[40px] leading-[1.08] tracking-[-0.03em] text-[var(--omeu-deep)]"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-3 text-[17px] font-light leading-[1.4] tracking-[-0.03em] text-[var(--omeu-sec-900)]">
                {selectedProject.description}
              </p>

              <div className="mt-6 grid gap-5 border-y border-[var(--omeu-border)] py-6 sm:grid-cols-2">
                <div>
                  <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[var(--omeu-pri-300)]">
                    The Challenge
                  </p>
                  <p className="mt-2 text-[15px] font-light leading-[1.45] text-[var(--omeu-sec-900)]">
                    {selectedProject.details.challenge}
                  </p>
                </div>
                <div>
                  <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[var(--omeu-pri-300)]">
                    What We Delivered
                  </p>
                  <p className="mt-2 text-[15px] font-light leading-[1.45] text-[var(--omeu-sec-900)]">
                    {selectedProject.details.outcome}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {selectedProject.details.deliverables.map((item) => (
                  <span
                    key={item}
                    className="rounded-[2px] bg-[var(--omeu-surface)] px-3 py-1.5 text-[13px] text-[var(--omeu-title)]"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="h-[44px] rounded-[2px] bg-[var(--omeu-blush)] px-5 text-[15px] text-[var(--omeu-pri-300)] hover:text-[var(--omeu-title)] omeu-focus"
                >
                  Back to Projects
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedProject.title
                    setSelectedProject(null)
                    onBookCall(`Similar to ${title}`)
                  }}
                  className="h-[44px] rounded-[2px] bg-[var(--omeu-primary)] px-6 text-[15px] text-[var(--omeu-on-primary)] hover:bg-[var(--omeu-primary-hover)] omeu-focus"
                >
                  Discuss a Similar Project
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

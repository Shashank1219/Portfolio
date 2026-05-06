import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import { ParallaxSection } from './ParallaxSection'
import { useI18n } from '../hooks/useI18n'

function TimelineNode() {
  return (
    <span
      className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border shadow-lg"
      style={{
        borderColor: 'var(--color-border-strong)',
        backgroundColor: 'var(--color-surface-elevated)',
        boxShadow: '0 0 20px color-mix(in srgb, var(--color-text-accent) 45%, transparent)',
      }}
      aria-hidden
    >
      <Briefcase className="h-4 w-4" style={{ color: 'var(--color-text)' }} />
    </span>
  )
}

function JobCard({ job, align }) {
  const center = align === 'center'
  return (
    <div
      className={`rounded-2xl border p-6 backdrop-blur-md sm:p-8 ${center ? 'md:text-center' : 'text-left'}`}
      style={{
        borderColor: 'var(--color-border)',
        backgroundColor: 'var(--color-surface)',
      }}
    >
      <div className={`flex flex-col gap-1 ${center ? 'md:items-center' : ''}`}>
        <h3 className="text-xl font-semibold" style={{ color: 'var(--color-text)' }}>
          {job.role}
        </h3>
        <time className="text-sm tabular-nums" style={{ color: 'var(--color-text-accent)' }}>
          {job.date}
        </time>
      </div>
      <p className={`mt-1 ${center ? 'md:text-center' : ''}`} style={{ color: 'var(--color-text-muted)' }}>
        {job.company}
      </p>
      <ul
        className={`mt-4 list-disc space-y-2 pl-5 ${center ? 'md:mx-auto md:max-w-xl md:text-left' : ''}`}
        style={{ color: 'var(--color-text-muted)' }}
      >
        {job.bullets.map((b) => (
          <li key={b.slice(0, 56)} className="leading-relaxed">
            {b}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Experience() {
  const { t } = useI18n()
  const jobs = t('experience.jobs')
  const list = Array.isArray(jobs) ? jobs : []

  return (
    <ParallaxSection id="experience" className="scroll-mt-24 py-20">
      <div className="px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="mb-12 text-center text-3xl font-bold tracking-tight sm:text-4xl"
          style={{ color: 'var(--color-text)' }}
        >
          {t('experience.title')}
        </motion.h2>

        <div className="relative mx-auto max-w-3xl">
          <div
            className="pointer-events-none absolute left-1/2 top-0 z-0 hidden h-full w-px -translate-x-1/2 md:block"
            style={{
              background: `linear-gradient(to bottom, transparent, color-mix(in srgb, var(--color-text-accent) 55%, transparent), transparent)`,
            }}
            aria-hidden
          />

          <ol className="relative z-10 space-y-10 md:space-y-14">
            {list.map((job, index) => (
              <motion.li
                key={`${job.company}-${job.date}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <div className="flex gap-4 max-md:flex-row md:hidden">
                  <div className="flex flex-col items-center">
                    <TimelineNode />
                    {index < list.length - 1 ? (
                      <div
                        className="mt-2 w-px flex-1 min-h-[2rem] grow"
                        style={{
                          background: `linear-gradient(to bottom, var(--color-border-strong), transparent)`,
                        }}
                        aria-hidden
                      />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1 text-left">
                    <JobCard job={job} align="left" />
                  </div>
                </div>

                <div className="hidden flex-col items-center text-center md:flex">
                  <TimelineNode />
                  <div className="mt-4 w-full max-w-xl px-2">
                    <JobCard job={job} align="center" />
                  </div>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </ParallaxSection>
  )
}

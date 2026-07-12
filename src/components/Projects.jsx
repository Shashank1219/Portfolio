import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { projects } from '../constants/data'
import { BrandGithub } from './BrandIcons'
import { ParallaxSection } from './ParallaxSection'
import { useI18n } from '../hooks/useI18n'
import { useTheme } from '../hooks/useTheme'

export function Projects() {
  const { t } = useI18n()
  const { isDark } = useTheme()

  return (
    <ParallaxSection id="projects" className="scroll-mt-24 py-20">
      <div className="px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="mb-12 text-center text-3xl font-bold tracking-tight sm:text-4xl"
          style={{ color: 'var(--color-text)' }}
        >
          {t('projects.title')}
        </motion.h2>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => {
            const meta = t(`projects.byId.${project.id}`)
            const title = typeof meta === 'object' && meta?.title ? meta.title : project.id
            const description = typeof meta === 'object' && meta?.description ? meta.description : ''
            const tags = typeof meta === 'object' && Array.isArray(meta?.tags) ? meta.tags : []
            const imageAlt = typeof meta === 'object' && meta?.imageAlt ? meta.imageAlt : ''

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.06 }}
                className="flex h-full flex-col overflow-hidden rounded-2xl border shadow-xl backdrop-blur-md"
                style={{
                  borderColor: 'var(--color-border)',
                  backgroundColor: 'var(--color-surface)',
                }}
              >
                {/* <div
                  className="aspect-video w-full"
                  style={{
                    background: `linear-gradient(to bottom right, color-mix(in srgb, var(--color-text) 8%, transparent), color-mix(in srgb, var(--color-text-accent) 12%, transparent))`,
                  }}
                  role="img"
                  aria-label={imageAlt}
                /> */}
                <div className="relative aspect-video w-full overflow-hidden bg-black/10">
                  {project.image ? (
                    <>
                      <img
                        src={project.image}
                        alt={imageAlt || title}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                      {isDark && <div className="absolute inset-0 bg-black/10 pointer-events-none" aria-hidden="true" />}
                    </>
                  ) : (
                    <div
                      className="h-full w-full"
                      style={{
                        background: `linear-gradient(to bottom right, color-mix(in srgb, var(--color-text) 8%, transparent), color-mix(in srgb, var(--color-text-accent) 12%, transparent))`,
                      }}
                      role="img"
                      aria-label={imageAlt || title}
                    />
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <h3 className="text-lg font-semibold" style={{ color: 'var(--color-text)' }}>
                    {title}
                  </h3>
                  <p className="flex-1 text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                    {description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border px-2.5 py-0.5 text-xs font-medium"
                        style={{
                          borderColor: 'var(--color-border-strong)',
                          backgroundColor: 'var(--color-surface-elevated)',
                          color: 'var(--color-text-accent)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div
                    className="flex items-center gap-3 border-t pt-4"
                    style={{ borderColor: 'var(--color-border)' }}
                  >
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-lg border p-2 transition hover:opacity-90"
                      style={{ borderColor: 'var(--color-border)', color: 'var(--color-text)' }}
                      aria-label={`${title} — GitHub`}
                    >
                      <BrandGithub className="h-5 w-5" />
                    </a>
                    {project.externalUrl ? (
                      <a
                        href={project.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center rounded-lg border p-2 transition hover:opacity-90"
                        style={{ borderColor: 'var(--color-border)', color: 'var(--color-text)' }}
                        aria-label={`${title} — external`}
                      >
                        <ExternalLink className="h-5 w-5" aria-hidden />
                      </a>
                    ) : null}
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </ParallaxSection>
  )
}

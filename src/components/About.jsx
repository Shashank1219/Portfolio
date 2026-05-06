import { motion } from 'framer-motion'
import { ParallaxSection } from './ParallaxSection'
import { useI18n } from '../hooks/useI18n'

export function About() {
  const { t } = useI18n()
  const bio = t('about.bio')
  const education = t('about.education')
  const paragraphs = Array.isArray(bio) ? bio : []

  return (
    <ParallaxSection id="about" className="scroll-mt-24 py-20">
      <div className="px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="mb-12 text-center text-3xl font-bold tracking-tight sm:text-4xl"
          style={{ color: 'var(--color-text)' }}
        >
          {t('about.title')}
        </motion.h2>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="flex flex-col gap-6 rounded-2xl border p-6 shadow-xl backdrop-blur-md sm:p-8"
            style={{
              borderColor: 'var(--color-border)',
              backgroundColor: 'var(--color-surface)',
            }}
          >
            {paragraphs.map((paragraph, idx) => (
              <p
                key={`bio-${idx}`}
                className="leading-relaxed"
                style={{ color: 'var(--color-text-muted)' }}
              >
                {paragraph}
              </p>
            ))}
          </motion.div>
          <div className="flex flex-col gap-8">
            {Array.isArray(education) &&
              education.map((ed, i) => (
                <motion.article
                  key={`${ed.school}-${ed.degree}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="rounded-2xl border p-6 shadow-lg backdrop-blur-md"
                  style={{
                    borderColor: 'var(--color-border-strong)',
                    backgroundColor: 'var(--color-surface-elevated)',
                  }}
                >
                  <p
                    className="text-xs font-semibold uppercase tracking-wider"
                    style={{ color: 'var(--color-text-accent)' }}
                  >
                    {ed.years}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold" style={{ color: 'var(--color-text)' }}>
                    {ed.degree}
                  </h3>
                  <p style={{ color: 'var(--color-text-muted)' }}>{ed.school}</p>
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                    {ed.detail}
                  </p>
                </motion.article>
              ))}
          </div>
        </div>
      </div>
    </ParallaxSection>
  )
}

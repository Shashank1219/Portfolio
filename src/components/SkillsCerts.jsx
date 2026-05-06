import { motion } from 'framer-motion'
import { Activity, ExternalLink, Guitar, Plane, UtensilsCrossed } from 'lucide-react'
import { certifications, hobbyIds, languages, skillCategories } from '../constants/data'
import { ParallaxSection } from './ParallaxSection'
import { SegmentedProgressBar } from './SegmentedProgressBar'
import { useI18n } from '../hooks/useI18n'

const hobbyIcons = {
  guitar: Guitar,
  badminton: Activity,
  cooking: UtensilsCrossed,
  travel: Plane,
}

function SkillCard({ categoryKey, skills, delay }) {
  const { t } = useI18n()
  const title = t(`skills.categoryTitles.${categoryKey}`)

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay }}
      className="flex flex-col gap-5 rounded-2xl border p-6 shadow-xl backdrop-blur-md sm:p-8"
      style={{
        borderColor: 'var(--color-border)',
        backgroundColor: 'var(--color-surface)',
      }}
    >
      <h3 className="text-lg font-semibold" style={{ color: 'var(--color-text)' }}>
        {title}
      </h3>
      <ul className="flex flex-col gap-2.5">
        {skills.map((s) => (
          <li
            key={s.key}
            className="flex items-center justify-between gap-3 border-b pb-2 text-sm last:border-b-0 last:pb-0"
            style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}
          >
            <span>{t(`skills.skillLabels.${s.key}`)}</span>
          </li>
        ))}
      </ul>
    </motion.article>
  )
}

export function SkillsCerts() {
  const { t } = useI18n()
  const r1delays = [0, 0.06, 0.12]
  const r2delays = [0, 0.08]

  return (
    <ParallaxSection id="skills" className="scroll-mt-24 py-20">
      <div className="px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="mb-12 text-center text-3xl font-bold tracking-tight sm:text-4xl"
          style={{ color: 'var(--color-text)' }}
        >
          {t('skills.sectionTitle')}
        </motion.h2>

        <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {skillCategories.row1.map((cat, i) => (
            <SkillCard
              key={cat.categoryKey}
              categoryKey={cat.categoryKey}
              skills={cat.skills}
              delay={r1delays[i]}
            />
          ))}
        </div>

        <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          {skillCategories.row2.map((cat, i) => (
            <SkillCard
              key={cat.categoryKey}
              categoryKey={cat.categoryKey}
              skills={cat.skills}
              delay={r2delays[i]}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.45 }}
          className="mb-12 rounded-2xl border p-6 shadow-lg backdrop-blur-md sm:p-8"
          style={{
            borderColor: 'var(--color-border-strong)',
            backgroundColor: 'var(--color-surface-elevated)',
          }}
        >
          <h3 className="mb-8 text-xl font-semibold" style={{ color: 'var(--color-text)' }}>
            {t('skills.certsTitle')}
          </h3>
          <ul className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
            {certifications.map((c) => (
              <li
                key={c.key}
                className="flex flex-wrap items-start justify-between gap-3 py-4 first:pt-0"
                style={{ borderColor: 'var(--color-border)' }}
              >
                <div className="min-w-0 flex-1">
                  <span className="font-medium" style={{ color: 'var(--color-text)' }}>
                    {t(`certifications.${c.key}.name`)}
                  </span>
                  <span className="mt-1 block text-sm" style={{ color: 'var(--color-text-accent)' }}>
                    {t(`certifications.${c.key}.issuer`)}
                  </span>
                </div>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center rounded-lg border p-2 transition hover:opacity-90"
                  style={{ borderColor: 'var(--color-border)', color: 'var(--color-text)' }}
                  aria-label={`${t(`certifications.${c.key}.name`)} — external credential`}
                >
                  <ExternalLink className="h-5 w-5" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4 }}
            className="w-full rounded-2xl border p-6 shadow-xl backdrop-blur-md sm:p-8 lg:w-[90%]"
            style={{
              borderColor: 'var(--color-border)',
              backgroundColor: 'var(--color-surface)',
            }}
          >
            <h3 className="mb-6 text-lg font-semibold" style={{ color: 'var(--color-text)' }}>
              {t('skills.langsTitle')}
            </h3>
            <div className="flex flex-col gap-6">
              {languages.map((lang) => (
                <div key={lang.key}>
                  <SegmentedProgressBar label={t(`languages.${lang.key}`)} level={lang.level} />
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="rounded-2xl border p-6 shadow-inner backdrop-blur-md sm:p-8"
            style={{
              borderColor: 'var(--color-border-strong)',
              backgroundColor: 'var(--color-surface-elevated)',
            }}
          >
            <h3 className="mb-6 text-lg font-semibold" style={{ color: 'var(--color-text)' }}>
              {t('skills.hobbiesTitle')}
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {hobbyIds.map((id) => {
                const Icon = hobbyIcons[id] ?? Activity
                return (
                  <div
                    key={id}
                    className="flex flex-col items-center gap-3 rounded-xl border p-4 text-center"
                    style={{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-surface)' }}
                  >
                    <Icon className="h-8 w-8 shrink-0" style={{ color: 'var(--color-text-accent)' }} aria-hidden />
                    <span className="text-sm font-medium" style={{ color: 'var(--color-text)' }}>
                      {t(`hobbies.${id}`)}
                    </span>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </ParallaxSection>
  )
}

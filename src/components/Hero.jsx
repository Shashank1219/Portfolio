import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ParallaxSection } from './ParallaxSection'
import profileImg from '../assets/profile.png'
import { siteMeta } from '../constants/data'
import { useI18n } from '../hooks/useI18n'
import { useNarrowViewport } from '../hooks/useNarrowViewport'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
}

const item = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 120, damping: 24 },
  },
}

export function Hero() {
  const { t } = useI18n()
  const sectionRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const narrow = useNarrowViewport()
  const disableParallax = Boolean(reduceMotion || narrow)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const fgY = useTransform(scrollYProgress, [0, 1], disableParallax ? [0, 0] : [0, -72])
  const bgY = useTransform(scrollYProgress, [0, 1], disableParallax ? [0, 0] : [0, -14.4])

  return (
    <ParallaxSection id="home" className="scroll-mt-24 pt-28">
      <div ref={sectionRef} className="relative overflow-hidden">
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-0 md:-inset-y-24"
          style={{ y: bgY }}
        >
          <div
            className="absolute left-[10%] top-[20%] h-64 w-64 rounded-full blur-3xl md:h-96 md:w-96"
            style={{ background: 'color-mix(in srgb, var(--color-text-accent) 18%, transparent)' }}
          />
          <div
            className="absolute bottom-[10%] right-[5%] h-56 w-56 rounded-full blur-3xl md:h-80 md:w-80"
            style={{ background: 'color-mix(in srgb, var(--color-text) 12%, transparent)' }}
          />
        </motion.div>

        <motion.div style={{ y: fgY }} className="relative z-10">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 pb-20 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-100px' }}
              className="flex flex-col gap-8"
            >
              <motion.h1
                variants={item}
                className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
                style={{ color: 'var(--color-text)' }}
              >
                {t('hero.headline')}
              </motion.h1>
              <motion.p
                variants={item}
                className="max-w-xl text-lg leading-relaxed sm:text-xl"
                style={{ color: 'var(--color-text-muted)' }}
              >
                {t('hero.summary')}
              </motion.p>
              <motion.div variants={item} className="flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="rounded-xl px-6 py-3 text-sm font-semibold shadow-lg transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: 'var(--color-button-primary)',
                    color: 'var(--color-button-primary-text)',
                    outlineColor: 'var(--color-text-accent)',
                  }}
                  aria-label={t('hero.ctaContact')}
                >
                  {t('hero.ctaContact')}
                </button>
                <button
                  type="button"
                  onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                  className="rounded-xl border px-6 py-3 text-sm font-semibold backdrop-blur-md transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    borderColor: 'var(--color-border-strong)',
                    backgroundColor: 'var(--color-surface)',
                    color: 'var(--color-text)',
                    outlineColor: 'var(--color-text-accent)',
                  }}
                  aria-label={t('hero.ctaProjects')}
                >
                  {t('hero.ctaProjects')}
                </button>
              </motion.div>
              {/* <motion.p
                variants={item}
                className="text-sm"
                style={{ color: 'var(--color-text-muted)' }}
              >
                {t('hero.titleLine')}
              </motion.p> */}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ type: 'spring', stiffness: 90, damping: 18 }}
              className="relative mx-auto flex w-full max-w-sm justify-center lg:max-w-none"
            >
              <div
                className="relative aspect-[4/5] w-64 max-w-full overflow-hidden shadow-2xl sm:w-72"
                style={{
                  borderRadius: 'clamp(1.5rem, 6vw, 2.75rem)',
                  borderWidth: '1px',
                  borderColor: 'var(--color-border-strong)',
                  boxShadow: '0 0 48px color-mix(in srgb, var(--color-glow) 40%, transparent)',
                }}
                role="img"
                aria-label={t('hero.portraitAlt')}
              >
                <div
                  className="pointer-events-none absolute inset-0 z-10"
                  style={{
                    background:
                      'radial-gradient(circle at 30% 20%, color-mix(in srgb, var(--color-text) 15%, transparent), transparent 55%)',
                  }}
                />
                <img
                  src={profileImg}
                  alt={siteMeta.fullName}
                  className="h-full w-full object-cover"
                  style={{ borderRadius: 'inherit' }}
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </ParallaxSection>
  )
}

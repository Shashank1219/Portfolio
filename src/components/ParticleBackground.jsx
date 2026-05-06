import { useCallback, useEffect, useMemo, useState } from 'react'
import Particles, { initParticlesEngine } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'
import { useTheme } from '../hooks/useTheme'

export function ParticleBackground() {
  const [ready, setReady] = useState(false)
  const { theme } = useTheme()

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine)
    }).then(() => setReady(true))
  }, [])

  const particleOptions = useMemo(() => {
    const isDark = theme === 'dark'
    return {
      fullScreen: { enable: false, zIndex: 0 },
      background: { color: { value: 'transparent' } },
      fpsLimit: isDark ? 90 : 60,
      detectRetina: true,
      particles: {
        color: {
          value: isDark
            ? ['#fbe094', '#c4b5fd', '#94a3b8']
            : ['#141414', '#57534e', '#a8a29e'],
        },
        move: {
          enable: true,
          speed: isDark ? 0.45 : 0.35,
          direction: 'none',
          outModes: { default: 'out' },
        },
        number: { value: isDark ? 48 : 36, density: { enable: true, area: 900 } },
        opacity: { value: { min: isDark ? 0.1 : 0.06, max: isDark ? 0.32 : 0.2 } },
        shape: { type: 'circle' },
        size: { value: { min: 1, max: 3 } },
        links: {
          enable: true,
          distance: 120,
          color: { value: isDark ? '#64748b' : '#a8a29e' },
          opacity: isDark ? 0.12 : 0.08,
          width: 0.6,
        },
      },
      interactivity: {
        events: {
          resize: { enable: true },
        },
      },
    }
  }, [theme])

  const particlesLoaded = useCallback(() => {}, [])

  if (!ready) return null

  return (
    <Particles
      key={theme}
      className="pointer-events-none fixed inset-0 -z-10 h-full min-h-[100dvh] w-full"
      particlesLoaded={particlesLoaded}
      options={particleOptions}
      id="portfolio-particles"
    />
  )
}

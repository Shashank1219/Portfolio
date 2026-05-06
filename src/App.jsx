import { lazy, Suspense } from 'react'
import { useI18n } from './hooks/useI18n'
import { CustomCursor } from './components/CustomCursor'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Experience } from './components/Experience'
import { Projects } from './components/Projects'
import { SkillsCerts } from './components/SkillsCerts'
import { Contact } from './components/Contact'

const ParticleBackground = lazy(() =>
  import('./components/ParticleBackground').then((m) => ({ default: m.ParticleBackground })),
)

function App() {
  const { t } = useI18n()

  return (
    <div className="relative min-h-[100dvh] overflow-x-hidden">
      <Suspense fallback={null}>
        <ParticleBackground />
      </Suspense>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <SkillsCerts />
        <Contact />
      </main>
      <footer
        className="border-t py-8 text-center text-sm backdrop-blur-md"
        style={{
          borderColor: 'var(--color-border)',
          backgroundColor: 'var(--color-surface)',
          color: 'var(--color-text-muted)',
        }}
      >
        <p>
          © {new Date().getFullYear()} {t('footer.line')}
        </p>
      </footer>
    </div>
  )
}

export default App

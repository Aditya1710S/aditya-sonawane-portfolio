import { lazy, Suspense } from 'react'
import { useTheme } from './hooks/useTheme'
import ParticleBackground from './components/ParticleBackground'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Education from './components/Education'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
const Projects = lazy(() => import('./components/Projects'))

export default function App() {
  const [dark, toggleTheme] = useTheme()
  return (
    <>
      <ParticleBackground dark={dark} />
      <Navbar dark={dark} onToggle={toggleTheme} />
      <main>
        <Hero /><About /><Skills /><Experience />
        <Suspense fallback={<p className="py-20 text-center muted">Loading projects…</p>}><Projects /></Suspense>
        <Education /><Certifications /><Contact />
      </main>
      <Footer /><BackToTop />
    </>
  )
}

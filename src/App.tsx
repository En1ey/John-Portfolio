import { useCallback, useEffect, useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { ProjectDialog } from './components/ProjectDialog'
import { Projects } from './components/Projects'
import { Services } from './components/Services'
import { Skills } from './components/Skills'
import { projects } from './data/projects'
import { useReveal } from './hooks/useReveal'

const WORK_PREFIX = '#work/'

/** Project details are addressable as #work/<slug>, so they can be linked and closed with Back. */
function useProjectFromHash() {
  const read = () => {
    const h = window.location.hash
    if (!h.startsWith(WORK_PREFIX)) return null
    return projects.find((p) => p.slug === decodeURIComponent(h.slice(WORK_PREFIX.length))) ?? null
  }
  const [project, setProject] = useState(read)

  useEffect(() => {
    const onHash = () => setProject(read())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const close = useCallback(() => {
    setProject(null)
    if (window.location.hash.startsWith(WORK_PREFIX)) {
      history.replaceState(null, '', `${window.location.pathname}${window.location.search}#projects`)
    }
  }, [])

  return { project, close }
}

export default function App() {
  useReveal()
  const { project, close } = useProjectFromHash()

  useEffect(() => {
    document.title = project
      ? `${project.title} | John Henley Llamos`
      : 'John Henley Llamos | Business Development, Web & UI/UX Design'
  }, [project])

  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <ProjectDialog project={project} onClose={close} />
    </>
  )
}

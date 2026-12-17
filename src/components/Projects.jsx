import { useMemo, useState } from 'react'
import Section from './Section'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'
import { useGithubProjects } from '../hooks/useGithubProjects'
import { CATEGORIES } from '../utils/categorize'
import { site } from '../config/site'

export default function Projects() {
  const { status, projects, live } = useGithubProjects()
  const [cat, setCat] = useState('All Projects')
  const [open, setOpen] = useState(null)
  const list = useMemo(() => projects.filter((p) => cat === 'All Projects' || p.categories.includes(cat)), [projects, cat])

  return (
    <Section id="projects" title="Projects from" accent="GitHub"
      subtitle={<>Discovered automatically from <a className="underline" href={site.github} target="_blank" rel="noopener noreferrer">{site.githubUser}</a> on GitHub.</>}>
      {status === 'fallback' && <p className="placeholder-box !mt-0 mb-4">Couldn’t reach the GitHub API (rate limit or network). Showing the saved list of public repos.</p>}
      <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Project categories">
        {CATEGORIES.map((c) => (
          <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${cat === c ? 'border-transparent bg-gradient-to-r from-brand-blue to-brand-violet text-white' : 'border-indigo-500/25 muted'}`}>{c}</button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        {status === 'loading' && Array.from({ length: 3 }, (_, i) => <div key={i} className="glass h-56 animate-pulse" />)}
        {status !== 'loading' && list.length === 0 && <p className="muted col-span-full py-10 text-center">No public repositories in this category yet.</p>}
        {list.map((p) => <ProjectCard key={p.id} p={p} onOpen={() => setOpen(p)} />)}
      </div>
      {live && <p className="muted mt-3 text-xs">Live data from the GitHub API.</p>}
      {open && <ProjectModal p={open} onClose={() => setOpen(null)} />}
    </Section>
  )
}

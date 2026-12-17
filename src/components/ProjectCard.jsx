import { Github, ExternalLink, Star } from 'lucide-react'
import { formatDate } from '../utils/categorize'
export default function ProjectCard({ p, onOpen }) {
  return (
    <article className="glass flex flex-col hover:-translate-y-1">
      <h3 className="text-lg font-semibold">{p.name} {p.featured && <Star size={14} className="inline text-amber-400" aria-label="Featured" />}</h3>
      <p className="muted text-xs">{p.categories.join(' · ')}{p.updated && ` · Updated ${formatDate(p.updated)}`}</p>
      <p className="mt-2 flex-1 text-sm">{p.description}</p>
      <div>{p.tech.slice(0, 6).map((t) => <span key={t} className="chip">{t}</span>)}</div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button className="btn !px-4 !py-2" onClick={onOpen}>Details</button>
        <a className="btn btn-primary !px-4 !py-2" href={p.url} target="_blank" rel="noopener noreferrer"><Github size={15} /> GitHub</a>
        {p.live && <a className="btn !px-4 !py-2" href={p.live} target="_blank" rel="noopener noreferrer"><ExternalLink size={15} /> Live demo</a>}
      </div>
    </article>
  )
}

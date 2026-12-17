import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { fetchReadme } from '../services/github'
export default function ProjectModal({ p, onClose }) {
  const [readme, setReadme] = useState(null)
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose()
    addEventListener('keydown', k)
    fetchReadme(p.repoName).then(setReadme).catch(() => setReadme(''))
    return () => removeEventListener('keydown', k)
  }, [p, onClose])
  return (
    <div className="fixed inset-0 z-40 grid place-items-center bg-black/60 p-5" onClick={onClose} role="dialog" aria-modal="true" aria-label={p.name}>
      <div className="max-h-[85vh] w-full max-w-2xl overflow-auto rounded-2xl border border-indigo-500/25 bg-white p-6 dark:bg-[#0b0d1e]" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between"><h3 className="text-xl font-bold">{p.name}</h3><button onClick={onClose} aria-label="Close"><X /></button></div>
        <p className="muted text-sm">{p.categories.join(' · ')}</p>
        <p className="mt-3">{p.description}</p>
        {p.features.length > 0 && <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>}
        <div>{p.tech.map((t) => <span key={t} className="chip">{t}</span>)}</div>
        {readme && <details className="mt-4"><summary className="cursor-pointer text-sm font-semibold">README excerpt</summary><pre className="muted mt-2 whitespace-pre-wrap text-xs">{readme.slice(0, 1500)}{readme.length > 1500 && '…'}</pre></details>}
        <a className="btn btn-primary mt-5" href={p.url} target="_blank" rel="noopener noreferrer">View on GitHub</a>
      </div>
    </div>
  )
}

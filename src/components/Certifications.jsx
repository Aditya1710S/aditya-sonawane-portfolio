import { Award, ExternalLink } from 'lucide-react'
import Section from './Section'
import { certifications } from '../data/experience'
export default function Certifications() {
  return (
    <Section id="certifications" title="" accent="Certifications">
      <div className="grid gap-4 sm:grid-cols-2">
        {certifications.map((c) => (
          <div key={c.title} className="glass">
            <Award className="mb-2 text-brand-violet" size={20} /><h3 className="font-semibold">{c.title}</h3><p className="muted text-sm">{c.issuer}</p>
            {c.link && <a className="mt-2 inline-flex items-center gap-1 text-sm text-brand-blue" href={c.link} target="_blank" rel="noopener noreferrer">View credential <ExternalLink size={14} /></a>}
          </div>
        ))}
      </div>
      <p className="muted mt-3 text-sm">Add credential links in <code>src/data/experience.js</code> and they appear automatically.</p>
    </Section>
  )
}

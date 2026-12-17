import { Zap } from 'lucide-react'
import Section from './Section'
import { n8nSkills, skillGroups } from '../data/skills'
export default function Skills() {
  return (
    <Section id="skills" title="Technical" accent="skills" subtitle="Grouped by category, without invented proficiency scores.">
      <div className="glass mb-4 !border-brand-violet">
        <h3 className="flex items-center gap-2 text-lg font-semibold"><Zap size={18} className="text-brand-violet" /> n8n Workflow Automation <span className="text-xs text-amber-500">FEATURED</span></h3>
        <div>{n8nSkills.map((s) => <span key={s} className="chip">{s}</span>)}</div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g) => (
          <div key={g.title} className="glass"><h3 className="font-semibold">{g.title}</h3><div>{g.items.map((s) => <span key={s} className="chip">{s}</span>)}</div></div>
        ))}
      </div>
    </Section>
  )
}

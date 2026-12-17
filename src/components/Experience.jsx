import Section from './Section'
import { experience } from '../data/experience'
export default function Experience() {
  return (
    <Section id="experience" title="Professional" accent="experience">
      <div className="ml-1.5 grid gap-4 border-l-2 border-indigo-500/25 pl-5">
        {experience.map((e) => (
          <article key={e.role} className="glass">
            <h3 className="text-lg font-semibold">{e.role}</h3>
            <p className="muted text-sm">{e.url ? <a className="underline" href={e.url} target="_blank" rel="noopener noreferrer">{e.company}</a> : e.company} · {e.period}</p>
            {e.points.length > 0 && <ul className="muted mt-3 list-disc space-y-1 pl-5 text-sm">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>}
            {e.tools && <div>{e.tools.map((t) => <span key={t} className="chip">{t}</span>)}</div>}
            {e.placeholder && <div className="placeholder-box">[EDITABLE PLACEHOLDER] Add verified responsibilities, tools, datasets and outcomes in <code>src/data/experience.js</code>.</div>}
          </article>
        ))}
      </div>
    </Section>
  )
}

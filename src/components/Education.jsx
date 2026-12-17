import Section from './Section'
import { education as e } from '../data/experience'
export default function Education() {
  return <Section id="education" title="" accent="Education"><div className="glass"><h3 className="text-lg font-semibold">{e.degree}</h3><p className="muted">{e.college}<br />{e.university} · {e.period}</p></div></Section>
}

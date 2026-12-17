import Section from './Section'
import { site } from '../config/site'
export default function About() {
  return <Section id="about" title="About" accent="me"><div className="glass space-y-3">{site.about.map((p) => <p key={p}>{p}</p>)}</div></Section>
}

import { useState } from 'react'
import { Mail, Phone, Github, Linkedin } from 'lucide-react'
import Section from './Section'
import { site } from '../config/site'
const FORM_ID = import.meta.env.VITE_FORMSPREE_ID

export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', message: '' })
  const [err, setErr] = useState({})
  const [msg, setMsg] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    const er = {}
    if (!f.name.trim()) er.name = 'Please enter your name.'
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)) er.email = 'Please enter a valid email.'
    if (f.message.trim().length < 10) er.message = 'Message needs at least 10 characters.'
    setErr(er)
    if (Object.keys(er).length) return
    if (!FORM_ID) { // no form service configured: fall back to the visitor's email app
      location.href = `mailto:${site.email}?subject=${encodeURIComponent('Portfolio message from ' + f.name)}&body=${encodeURIComponent(f.message + '\n\nReply to: ' + f.email)}`
      setMsg('Opening your email app…'); return
    }
    try {
      const r = await fetch(`https://formspree.io/f/${FORM_ID}`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(f) })
      if (!r.ok) throw new Error()
      setMsg('Thanks! Your message was sent.'); setF({ name: '', email: '', message: '' })
    } catch { setMsg('Sorry, sending failed. Please email me directly.') }
  }
  const Field = ({ k, children }) => <div>{children}<p className="min-h-4 text-sm text-red-500">{err[k]}</p></div>
  const input = 'w-full rounded-xl border border-indigo-500/25 bg-white/70 p-3 dark:bg-white/5'
  return (
    <Section id="contact" title="Get in" accent="touch">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-3">
          <a className="btn" href={`mailto:${site.email}`}><Mail size={16} /> {site.email}</a><br />
          <a className="btn" href={`tel:${site.phone.replace(/\s/g, '')}`}><Phone size={16} /> {site.phone}</a><br />
          <a className="btn" href={site.github} target="_blank" rel="noopener noreferrer"><Github size={16} /> GitHub</a><br />
          <a className="btn" href={site.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={16} /> LinkedIn</a>
        </div>
        <form onSubmit={submit} noValidate className="grid gap-1">
          <Field k="name"><input className={input} placeholder="Your name" aria-label="Name" value={f.name} onChange={set('name')} /></Field>
          <Field k="email"><input className={input} type="email" placeholder="Your email" aria-label="Email" value={f.email} onChange={set('email')} /></Field>
          <Field k="message"><textarea className={input} rows={5} placeholder="Message" aria-label="Message" value={f.message} onChange={set('message')} /></Field>
          <button className="btn btn-primary justify-center" type="submit">Send message</button>
          <p className="muted text-sm" role="status">{msg}</p>
        </form>
      </div>
    </Section>
  )
}

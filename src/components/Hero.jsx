import { motion } from 'framer-motion'
import { Github, Linkedin, Download, ArrowDown } from 'lucide-react'
import { site } from '../config/site'
export default function Hero() {
  return (
    <header id="home" className="mx-auto grid min-h-screen max-w-5xl items-center gap-10 px-5 pb-10 pt-28 md:grid-cols-[1.4fr_1fr]">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <p className="text-sm uppercase tracking-widest text-brand-blue">{site.location}</p>
        <h1 className="my-3 text-4xl font-bold leading-tight sm:text-6xl">Hi, I’m <span className="grad-text">{site.shortName}</span></h1>
        <p className="muted text-lg">{site.headline}</p>
        <p className="muted mt-2">{site.tagline}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a className="btn btn-primary" href="#projects">View projects <ArrowDown size={16} /></a>
          <a className="btn" href={site.resume} download><Download size={16} /> Resume</a>
          <a className="btn" href={site.github} target="_blank" rel="noopener noreferrer"><Github size={16} /> GitHub</a>
          <a className="btn" href={site.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={16} /> LinkedIn</a>
        </div>
      </motion.div>
      <motion.img initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}
        src={site.photo} alt="Portrait of Aditya Sonawane" width="280" height="280"
        className="mx-auto aspect-square w-[min(280px,70vw)] rounded-full border-2 border-brand-violet bg-black object-cover shadow-[0_0_60px_rgba(99,102,241,.35)]" />
    </header>
  )
}

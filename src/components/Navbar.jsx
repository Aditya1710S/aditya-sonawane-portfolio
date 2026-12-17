import { useState } from 'react'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { nav } from '../config/site'
export default function Navbar({ dark, onToggle }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-indigo-500/20 bg-white/70 backdrop-blur-lg dark:bg-[#05060f]/70">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5" aria-label="Main">
        <a href="#home" className="grad-text text-lg font-bold">AS.dev</a>
        <ul className="hidden items-center gap-6 text-sm md:flex">
          {nav.map(([l, h]) => <li key={h}><a className="muted hover:text-violet-500" href={h}>{l}</a></li>)}
        </ul>
        <div className="flex items-center gap-2">
          <button className="btn !p-2" onClick={onToggle} aria-label="Toggle theme">{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
          <button className="btn !p-2 md:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
      </nav>
      {open && (
        <ul className="border-t border-indigo-500/20 bg-white px-5 py-3 dark:bg-[#0b0d1e] md:hidden">
          {nav.map(([l, h]) => <li key={h}><a className="block py-2" href={h} onClick={() => setOpen(false)}>{l}</a></li>)}
        </ul>
      )}
    </header>
  )
}

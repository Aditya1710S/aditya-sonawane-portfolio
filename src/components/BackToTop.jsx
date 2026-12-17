import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
export default function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => { const f = () => setShow(scrollY > 500); addEventListener('scroll', f); return () => removeEventListener('scroll', f) }, [])
  if (!show) return null
  return <button className="btn fixed bottom-5 right-5 z-20 !p-3" aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp size={18} /></button>
}

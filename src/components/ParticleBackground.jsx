import { useEffect, useRef } from 'react'
// Lightweight canvas node network. Respects reduced-motion.
export default function ParticleBackground({ dark }) {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current, cx = cv.getContext('2d')
    let W, H, raf
    const resize = () => { W = cv.width = innerWidth; H = cv.height = innerHeight }
    resize(); addEventListener('resize', resize)
    const pts = Array.from({ length: 55 }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3 }))
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const frame = () => {
      cx.clearRect(0, 0, W, H)
      cx.fillStyle = dark ? 'rgba(139,92,246,.7)' : 'rgba(99,102,241,.5)'
      pts.forEach((p) => { p.x = (p.x + p.vx + W) % W; p.y = (p.y + p.vy + H) % H; cx.beginPath(); cx.arc(p.x, p.y, 1.6, 0, 7); cx.fill() })
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y)
        if (d < 130) { cx.strokeStyle = `rgba(59,130,246,${0.25 * (1 - d / 130)})`; cx.beginPath(); cx.moveTo(pts[i].x, pts[i].y); cx.lineTo(pts[j].x, pts[j].y); cx.stroke() }
      }
      if (!still) raf = requestAnimationFrame(frame)
    }
    frame()
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize) }
  }, [dark])
  return <canvas ref={ref} aria-hidden="true" className="fixed inset-0 -z-10 h-full w-full" />
}

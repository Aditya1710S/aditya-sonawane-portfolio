import { motion } from 'framer-motion'
export default function Section({ id, title, accent, subtitle, children }) {
  return (
    <section id={id} className="mx-auto max-w-5xl px-5 pt-24">
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6 }}>
        <h2 className="text-3xl font-bold sm:text-4xl">{title} <span className="grad-text">{accent}</span></h2>
        {subtitle && <p className="muted mb-6 mt-1">{subtitle}</p>}
        <div className={subtitle ? '' : 'mt-6'}>{children}</div>
      </motion.div>
    </section>
  )
}

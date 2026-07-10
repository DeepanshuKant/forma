import { motion } from 'framer-motion'
import { stats } from '../data/content'

export default function Stats() {
  return (
    <section className="relative px-6 md:px-10 py-20 border-y border-ink/10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
          >
            <div className="text-5xl md:text-6xl font-semibold text-rust tracking-tight">{s.value}</div>
            <p className="mt-3 text-ink/50 text-sm md:text-base max-w-xs">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { services } from '../data/content'
import RevealText from './RevealText'

export default function Services() {
  return (
    <section id="services" className="relative px-6 md:px-10 py-28 md:py-36">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-16 flex-wrap gap-6">
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight">
            <RevealText>What we build</RevealText>
          </h2>
          <p className="max-w-sm text-ink/50 text-sm md:text-base">
            Eight system types, each a proven pattern of coordinated agents solving one
            specific, repeatable workflow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
          {services.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.08 }}
              className="group border-t border-ink/10 py-8 flex flex-col gap-4 hover:border-rust/60 transition-colors"
              data-cursor-hover
            >
              <div className="flex items-start justify-between">
                <span className="text-xs text-ink/40 font-mono">{s.n}</span>
                <span className="text-rust opacity-0 group-hover:opacity-100 transition-opacity text-xl -translate-x-2 group-hover:translate-x-0 duration-300">
                  &rarr;
                </span>
              </div>
              <h3 className="text-xl md:text-2xl font-medium tracking-tight group-hover:text-rust transition-colors">
                {s.title}
              </h3>
              <p className="text-ink/50 text-sm md:text-base max-w-md">{s.desc}</p>
              <div className="flex flex-wrap gap-2 mt-1">
                {s.tags.map((t) => (
                  <span key={t} className="text-[11px] uppercase tracking-wide text-ink/40 border border-ink/15 rounded-full px-3 py-1">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

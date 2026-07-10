import { motion } from 'framer-motion'
import { process } from '../data/content'
import RevealText from './RevealText'

export default function Process() {
  return (
    <section id="process" className="relative px-6 md:px-10 py-28 md:py-36">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-semibold tracking-tight mb-20">
          <RevealText>How an engagement runs</RevealText>
        </h2>

        <div className="flex flex-col">
          {process.map((p, i) => (
            <motion.div
              key={p.step}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="grid grid-cols-1 md:grid-cols-[100px_1fr_1.2fr] gap-4 md:gap-10 border-t border-ink/10 py-10 items-start"
            >
              <span className="font-serif-italic text-3xl text-ink/30">{p.step}</span>
              <h3 className="text-2xl md:text-3xl font-medium tracking-tight">{p.title}</h3>
              <p className="text-ink/50 text-base leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

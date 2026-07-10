import { motion } from 'framer-motion'
import { edge } from '../data/content'
import RevealText from './RevealText'

export default function Edge() {
  return (
    <section id="edge" className="relative px-6 md:px-10 py-28 md:py-36 bg-ink text-bone">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-semibold tracking-tight mb-16">
          <RevealText>Why not just hire, or DIY it</RevealText>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-14">
          {edge.map((e, i) => (
            <motion.div
              key={e.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
            >
              <div className="w-10 h-10 rounded-full bg-rust mb-5 flex items-center justify-center text-bone text-sm font-medium">
                {i + 1}
              </div>
              <h3 className="text-2xl font-medium tracking-tight mb-3">{e.title}</h3>
              <p className="text-bone/60 leading-relaxed max-w-md">{e.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

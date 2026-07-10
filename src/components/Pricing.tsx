import { motion } from 'framer-motion'
import { tiers } from '../data/content'
import RevealText from './RevealText'
import MagneticButton from './MagneticButton'

export default function Pricing() {
  return (
    <section id="pricing" className="relative px-6 md:px-10 py-28 md:py-36">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-semibold tracking-tight mb-16">
          <RevealText>How engagements are structured</RevealText>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`rounded-2xl p-8 flex flex-col border ${
                t.featured ? 'bg-ink text-bone border-ink' : 'border-ink/15'
              }`}
            >
              <h3 className="text-xl font-medium tracking-tight">{t.name}</h3>
              <p className={`text-sm mt-1 ${t.featured ? 'text-bone/50' : 'text-ink/40'}`}>{t.price}</p>
              <p className={`mt-5 text-sm leading-relaxed ${t.featured ? 'text-bone/70' : 'text-ink/60'}`}>
                {t.desc}
              </p>
              <ul className="mt-6 flex flex-col gap-3 flex-1">
                {t.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm">
                    <span className="text-rust">&#10003;</span>
                    <span className={t.featured ? 'text-bone/70' : 'text-ink/60'}>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <MagneticButton
            as="a"
            href="#contact"
            className="rounded-full bg-rust text-bone px-8 py-4 text-sm font-medium hover:bg-ink transition-colors"
          >
            Talk through your workflow
          </MagneticButton>
        </div>
      </div>
    </section>
  )
}

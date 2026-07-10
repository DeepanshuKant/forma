import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import RevealText from './RevealText'
import MagneticButton from './MagneticButton'

export default function CTA() {
  const [submitted, setSubmitted] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [workflow, setWorkflow] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !workflow.trim()) return
    setSubmitted(true)
  }

  return (
    <section id="contact" className="relative px-6 md:px-10 py-28 md:py-40">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-7xl font-semibold tracking-tight leading-[0.95]">
          <RevealText>Tell us your most</RevealText>
          <RevealText delay={0.1} className="font-serif-italic font-normal text-rust">
            painful repeatable workflow.
          </RevealText>
        </h2>
        <p className="mt-8 text-ink/50 max-w-xl mx-auto">
          That's where we start. One well-scoped conversation is worth more than a long deck.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="mt-14 max-w-lg mx-auto text-left"
        >
          {submitted ? (
            <div className="border border-ink/15 rounded-2xl p-10 text-center">
              <p className="text-xl font-medium">Got it.</p>
              <p className="text-ink/50 mt-2 text-sm">
                We'll come back to you within a couple of working days.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="bg-transparent border-b border-ink/20 focus:border-rust outline-none py-3 text-lg placeholder:text-ink/30 transition-colors"
                required
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Work email"
                className="bg-transparent border-b border-ink/20 focus:border-rust outline-none py-3 text-lg placeholder:text-ink/30 transition-colors"
                required
              />
              <textarea
                value={workflow}
                onChange={(e) => setWorkflow(e.target.value)}
                placeholder="What's the workflow eating your team's time?"
                rows={3}
                className="bg-transparent border-b border-ink/20 focus:border-rust outline-none py-3 text-lg placeholder:text-ink/30 transition-colors resize-none"
                required
              />
              <div className="mt-4 flex justify-center">
                <MagneticButton
                  as="button"
                  className="rounded-full bg-ink text-bone px-8 py-4 text-sm font-medium hover:bg-rust transition-colors"
                >
                  Send it over
                </MagneticButton>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}

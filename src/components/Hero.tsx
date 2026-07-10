import { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import MagneticButton from './MagneticButton'

const AgentCore = lazy(() => import('./scene/AgentCore'))

export default function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden pt-28 pb-10 px-6 md:px-10">
      <div className="absolute right-[-70px] bottom-[-60px] md:right-[-20px] md:bottom-[-30px] w-[380px] h-[380px] md:w-[560px] md:h-[560px] -z-0 opacity-95 pointer-events-none">
        <Suspense fallback={null}>
          <AgentCore />
        </Suspense>
      </div>
      <div className="absolute inset-0 -z-0 bg-gradient-to-t from-bone via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 flex-1 flex flex-col justify-center max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="uppercase tracking-[0.25em] text-xs text-ink/50 mb-6"
        >
          Multi-agent AI systems, built on Claude
        </motion.p>

        <h1 className="text-[13vw] leading-[0.92] md:text-[6.4vw] font-semibold tracking-tight">
          <span className="split-line">
            <motion.span
              initial={{ y: '110%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="inline-block"
            >
              We build the agents
            </motion.span>
          </span>
          <span className="split-line">
            <motion.span
              initial={{ y: '110%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="inline-block font-serif-italic font-normal text-rust"
            >
              your team won't hire.
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-8 max-w-xl text-ink/60 text-base md:text-lg"
        >
          Production-grade, autonomous agent pipelines for mid-market companies that need
          real AI automation, without a 6-month internal hiring cycle.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-10 flex items-center gap-5"
        >
          <MagneticButton
            as="a"
            href="#contact"
            className="rounded-full bg-ink text-bone px-7 py-3.5 text-sm font-medium hover:bg-rust transition-colors"
          >
            Book a discovery call
          </MagneticButton>
          <MagneticButton
            as="a"
            href="#services"
            className="rounded-full border border-ink/25 px-7 py-3.5 text-sm hover:border-ink/60 transition-colors"
          >
            See what we build
          </MagneticButton>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="relative z-10 flex items-end justify-between text-xs text-ink/40 uppercase tracking-widest"
      >
        <span>Scroll</span>
        <span className="hidden md:inline">Claude / Anthropic stack: agentic systems, not chatbots</span>
      </motion.div>
    </section>
  )
}

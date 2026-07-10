import { motion, useInView } from 'framer-motion'
import { useRef, type ReactNode } from 'react'

export default function RevealText({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <span ref={ref} className="split-line">
      <motion.span
        className={className}
        style={{ display: 'inline-block' }}
        initial={{ y: '110%' }}
        animate={inView ? { y: '0%' } : { y: '110%' }}
        transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.span>
    </span>
  )
}
